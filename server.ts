import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Official CNT Business Partners recipient email for all Contact Us submissions
const OFFICIAL_RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'info@cntbusinesspartners.co.za';

const ALLOWED_ENQUIRY_TYPES = new Set([
  'General Corporate Enquiry',
  'CNTPartner OS Builder',
  'CNTEstates — Property & Estate Management',
  'CNTCollect — Accounts Receivable & Recovery',
  'CNTAds — AI Advertising & Creative Studio',
  'Digital Services & Transformation',
  'Strategic Partnership Opportunity',
]);

// Sliding-window in-memory rate limiter: max 5 contact submissions per 15 min per IP
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const ipSubmissionMap = new Map<string, number[]>();

function isRateLimited(ipKey: string): boolean {
  const now = Date.now();
  const timestamps = (ipSubmissionMap.get(ipKey) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipSubmissionMap.set(ipKey, timestamps);
    return true;
  }
  timestamps.push(now);
  ipSubmissionMap.set(ipKey, timestamps);
  return false;
}

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u001F\u007F\r\n]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function isValidTelephone(phone: string): boolean {
  if (!phone) return true;
  return /^[+\d\s().-]{7,25}$/.test(phone);
}

function isSafeExternalWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      host.endsWith('.local')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function resolvePublicBaseUrl(req: Request): string {
  const configured = process.env.APP_URL?.trim();
  if (configured && configured !== 'MY_APP_URL') {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fallback to request host
    }
  }
  const proto = req.headers['x-forwarded-proto'] === 'https' ? 'https' : req.protocol;
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

interface StoredEnquiry {
  referenceId: string;
  receivedAt: string;
  recipientEmail: string;
  fullName: string;
  company: string;
  email: string;
  telephone: string;
  enquiryType: string;
  message: string;
  deliveryProvider?: 'smtp' | 'resend';
  deliveryMessageId?: string;
}

function getEmailProviderConfig() {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser || OFFICIAL_RECIPIENT_EMAIL;

  if (smtpHost && smtpUser && smtpPass) {
    return {
      provider: 'smtp' as const,
      smtpHost,
      smtpPort,
      smtpSecure,
      smtpUser,
      smtpPass,
      from: smtpFrom,
    };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM?.trim();
  if (resendApiKey && resendFrom) {
    return {
      provider: 'resend' as const,
      resendApiKey,
      from: resendFrom,
    };
  }

  return null;
}

function buildEnquiryEmailContent(record: StoredEnquiry) {
  const formattedTime = new Date(record.receivedAt).toLocaleString('en-ZA', {
    dateStyle: 'full',
    timeStyle: 'long',
    timeZone: 'Africa/Johannesburg',
  });

  const subject = `[CNT Website Enquiry · ${record.referenceId}] ${record.enquiryType} — ${record.company}`;

  const text = [
    'CNT BUSINESS PARTNERS (Pty) Ltd — Official Website Contact Enquiry',
    '==================================================================',
    '',
    `Reference ID:           ${record.referenceId}`,
    `Submitted At (SAST):    ${formattedTime}`,
    `ISO Timestamp:          ${record.receivedAt}`,
    `Recipient:              ${record.recipientEmail}`,
    '',
    'Visitor Details',
    '---------------',
    `Full Name:              ${record.fullName}`,
    `Company / Organisation: ${record.company}`,
    `Email Address:          ${record.email}`,
    `Telephone Number:       ${record.telephone || 'Not provided'}`,
    `Subject / Enquiry Type: ${record.enquiryType}`,
    '',
    'Message',
    '-------',
    record.message,
    '',
    '---',
    'Reply directly to this email to respond to the visitor (Reply-To is set to the visitor email address).',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
      <div style="background-color: #070d1b; color: #ffffff; padding: 20px 24px;">
        <p style="margin: 0; font-size: 12px; color: #38bdf8; letter-spacing: 0.04em;">CNT BUSINESS PARTNERS (Pty) Ltd</p>
        <h1 style="margin: 6px 0 0; font-size: 18px; font-weight: 700;">New Website Contact Enquiry</h1>
      </div>
      <div style="padding: 24px; background-color: #ffffff;">
        <p style="margin: 0 0 16px; font-size: 13px; color: #475569;">
          <strong>Reference:</strong> ${escapeHtml(record.referenceId)}<br />
          <strong>Submitted:</strong> ${escapeHtml(formattedTime)}
        </p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 38%;">Full Name</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${escapeHtml(record.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Company / Organisation</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${escapeHtml(record.company)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email Address</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${encodeURIComponent(record.email)}" style="color: #0284c7;">${escapeHtml(record.email)}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Telephone Number</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(record.telephone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Subject / Enquiry Type</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${escapeHtml(record.enquiryType)}</td>
          </tr>
        </table>
        <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; color: #475569;">Enquiry Message</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(record.message)}</p>
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
          Delivered to ${escapeHtml(record.recipientEmail)}. Reply directly to respond to ${escapeHtml(record.fullName)} (${escapeHtml(record.email)}).
        </p>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function deliverEnquiryEmail(
  record: StoredEnquiry,
): Promise<{ provider: 'smtp' | 'resend'; messageId: string }> {
  const config = getEmailProviderConfig();
  if (!config) {
    const err = new Error('EMAIL_SERVICE_UNCONFIGURED');
    err.name = 'EMAIL_SERVICE_UNCONFIGURED';
    throw err;
  }

  const { subject, text, html } = buildEnquiryEmailContent(record);

  if (config.provider === 'smtp') {
    const transporter = nodemailer.createTransport({
      host: config.smtpHost,
      port: config.smtpPort,
      secure: config.smtpSecure,
      auth: {
        user: config.smtpUser,
        pass: config.smtpPass,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const info = await transporter.sendMail({
      from: config.from,
      to: record.recipientEmail,
      replyTo: `${record.fullName} <${record.email}>`,
      subject,
      text,
      html,
    });

    return {
      provider: 'smtp',
      messageId: info.messageId || record.referenceId,
    };
  }

  // Resend API delivery
  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.from,
      to: [record.recipientEmail],
      reply_to: record.email,
      subject,
      text,
      html,
    }),
    signal: AbortSignal.timeout(10000),
  });

  const resendBody = (await resendResponse.json().catch(() => null)) as {
    id?: string;
    message?: string;
  } | null;

  if (!resendResponse.ok || !resendBody?.id) {
    throw new Error(resendBody?.message || `Email API rejected delivery (HTTP ${resendResponse.status})`);
  }

  return {
    provider: 'resend',
    messageId: resendBody.id,
  };
}

async function persistEnquiry(record: StoredEnquiry): Promise<void> {
  const dataDir = path.resolve(__dirname, 'data');
  await fs.mkdir(dataDir, { recursive: true });
  const targetFile = path.resolve(dataDir, 'enquiries.ndjson');
  if (!targetFile.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid enquiry storage path.');
  }
  await fs.appendFile(targetFile, `${JSON.stringify(record)}\n`, { encoding: 'utf8', mode: 0o600 });
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  // Basic security response headers (no X-Frame-Options so AI Studio iframe preview renders)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Dynamic robots.txt with absolute Sitemap URL
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = resolvePublicBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  // Dynamic XML Sitemap with resolved canonical host
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = resolvePublicBaseUrl(req);
    const urls = [
      { loc: '/', changefreq: 'weekly', priority: '1.0' },
      { loc: '/products/cntpartner-os-builder', changefreq: 'monthly', priority: '0.9' },
      { loc: '/products/cntestates', changefreq: 'monthly', priority: '0.8' },
      { loc: '/products/cntcollect', changefreq: 'monthly', priority: '0.8' },
      { loc: '/products/cntads', changefreq: 'monthly', priority: '0.8' },
      { loc: '/legal/privacy-policy', changefreq: 'yearly', priority: '0.3' },
      { loc: '/legal/terms-and-conditions', changefreq: 'yearly', priority: '0.3' },
      { loc: '/legal/cookie-policy', changefreq: 'yearly', priority: '0.3' },
    ];
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls.map(
        (u) =>
          `  <url>\n    <loc>${baseUrl}${u.loc}</loc>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
      ),
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  // Health check endpoint (non-sensitive operational status)
  app.get('/api/health', (_req: Request, res: Response) => {
    const emailConfig = getEmailProviderConfig();
    res.json({
      status: 'ok',
      service: 'cnt-business-partners-corporate',
      recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
      emailDeliveryConfigured: Boolean(emailConfig),
    });
  });

  // Verified Contact Form Submission Endpoint — delivers to info@cntbusinesspartners.co.za
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | null;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, error: 'Invalid request payload.' });
        return;
      }

      // Honeypot anti-spam trap (hidden field must stay empty)
      const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
      if (honeypot.length > 0) {
        res.status(400).json({ ok: false, error: 'Unable to process this submission.' });
        return;
      }

      const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
      if (isRateLimited(clientIp)) {
        res.status(429).json({
          ok: false,
          error: 'Too many enquiries submitted recently. Please wait a few minutes before trying again.',
        });
        return;
      }

      const fullName = sanitizeSingleLine(body.fullName, 120);
      const company = sanitizeSingleLine(body.company, 160);
      const email = sanitizeSingleLine(body.email, 254).toLowerCase();
      const telephone = sanitizeSingleLine(body.telephone, 30);
      const enquiryType = sanitizeSingleLine(body.enquiryType, 100);
      const message = sanitizeMessage(body.message, 3000);

      const fieldErrors: Record<string, string> = {};
      if (fullName.length < 2) {
        fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
      }
      if (company.length < 2) {
        fieldErrors.company = 'Please enter your company or organisation name.';
      }
      if (!isValidEmail(email)) {
        fieldErrors.email = 'Please enter a valid business or personal email address.';
      }
      if (!isValidTelephone(telephone)) {
        fieldErrors.telephone =
          'Please enter a valid telephone number (digits, spaces, +, -, parentheses).';
      }
      if (!ALLOWED_ENQUIRY_TYPES.has(enquiryType)) {
        fieldErrors.enquiryType = 'Please select a valid subject or enquiry type.';
      }
      if (message.length < 15) {
        fieldErrors.message =
          'Please provide at least 15 characters describing your business requirement or enquiry.';
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          ok: false,
          error: 'Please review the highlighted form fields and try again.',
          fieldErrors,
        });
        return;
      }

      const referenceId = `CNT-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const record: StoredEnquiry = {
        referenceId,
        receivedAt: new Date().toISOString(),
        recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
        fullName,
        company,
        email,
        telephone,
        enquiryType,
        message,
      };

      // Deliver email to info@cntbusinesspartners.co.za — only report success when confirmed
      let deliveryResult: { provider: 'smtp' | 'resend'; messageId: string };
      try {
        deliveryResult = await deliverEnquiryEmail(record);
      } catch (mailError) {
        const isUnconfigured =
          mailError instanceof Error && mailError.name === 'EMAIL_SERVICE_UNCONFIGURED';

        if (isUnconfigured) {
          console.warn(
            `Contact form email delivery to ${OFFICIAL_RECIPIENT_EMAIL} is not configured. Configure SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY/RESEND_FROM in server secrets.`,
          );
          res.status(503).json({
            ok: false,
            code: 'EMAIL_SERVICE_UNCONFIGURED',
            recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
            error: `Automated email delivery to ${OFFICIAL_RECIPIENT_EMAIL} is not yet configured on the server. Please email ${OFFICIAL_RECIPIENT_EMAIL} directly using your email application.`,
          });
          return;
        }

        console.error(`Contact enquiry email delivery to ${OFFICIAL_RECIPIENT_EMAIL} failed:`, mailError);
        res.status(502).json({
          ok: false,
          code: 'EMAIL_DELIVERY_FAILED',
          recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
          error: `We could not deliver your enquiry to ${OFFICIAL_RECIPIENT_EMAIL} right now due to an email service error. Please try again shortly or email ${OFFICIAL_RECIPIENT_EMAIL} directly.`,
        });
        return;
      }

      record.deliveryProvider = deliveryResult.provider;
      record.deliveryMessageId = deliveryResult.messageId;

      // Persist confirmed delivery log locally on server
      try {
        await persistEnquiry(record);
      } catch (persistErr) {
        console.error('Failed to write local enquiry audit log after email delivery:', persistErr);
      }

      // Optional outbound webhook mirror when configured
      const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
      if (webhookUrl && isSafeExternalWebhookUrl(webhookUrl)) {
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(5000),
        }).catch(() => {
          // Non-blocking optional mirror
        });
      }

      res.status(201).json({
        ok: true,
        referenceId,
        recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
        receivedAt: record.receivedAt,
        message: `Your enquiry has been successfully sent to ${OFFICIAL_RECIPIENT_EMAIL}. Our team will reply directly to ${email}.`,
      });
    } catch (error) {
      console.error('Unexpected error handling contact enquiry:', error);
      res.status(500).json({
        ok: false,
        recipientEmail: OFFICIAL_RECIPIENT_EMAIL,
        error: `We could not process your enquiry right now due to an unexpected server error. Please email ${OFFICIAL_RECIPIENT_EMAIL} directly.`,
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CNT Business Partners server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
