import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Globe2, Loader2, Mail, ShieldCheck } from 'lucide-react';
import { COMPANY, ENQUIRY_TYPES } from '../data/ecosystemData';

interface ContactSectionProps {
  selectedEnquiryType: string;
  preselectedNote?: string;
}

interface FormState {
  fullName: string;
  company: string;
  email: string;
  telephone: string;
  enquiryType: string;
  message: string;
  website: string; // Honeypot field
}

interface SubmissionReceipt {
  referenceId: string;
  recipientEmail: string;
  receivedAt: string;
  message: string;
}

export function ContactSection({ selectedEnquiryType, preselectedNote }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    company: '',
    email: '',
    telephone: '',
    enquiryType: selectedEnquiryType || ENQUIRY_TYPES[0],
    message: '',
    website: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (selectedEnquiryType) {
      setForm((prev) => ({
        ...prev,
        enquiryType: selectedEnquiryType,
        message:
          preselectedNote && prev.message.trim().length === 0
            ? `Enquiry regarding ${preselectedNote}: `
            : prev.message,
      }));
    }
  }, [selectedEnquiryType, preselectedNote]);

  const validateClientSide = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (form.company.trim().length < 2) {
      errors.company = 'Please enter your company or organisation name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.telephone.trim() && !/^[+\d\s().-]{7,25}$/.test(form.telephone.trim())) {
      errors.telephone = 'Please enter a valid telephone number.';
    }
    if (!form.enquiryType) {
      errors.enquiryType = 'Please select an enquiry subject.';
    }
    if (form.message.trim().length < 15) {
      errors.message = 'Please share at least 15 characters describing your requirement.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    setReceipt(null);

    const clientErrors = validateClientSide();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceId?: string;
        recipientEmail?: string;
        receivedAt?: string;
        message?: string;
      } | null;

      if (!response.ok || !payload?.ok || !payload.referenceId) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            `Your enquiry could not be delivered to ${COMPANY.officialEmail} right now. Please try again or email us directly.`,
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        recipientEmail: payload.recipientEmail || COMPANY.officialEmail,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        message:
          payload.message ||
          `Your enquiry has been successfully delivered to ${COMPANY.officialEmail}.`,
      });

      setForm({
        fullName: '',
        company: '',
        email: '',
        telephone: '',
        enquiryType: ENQUIRY_TYPES[0],
        message: '',
        website: '',
      });
    } catch {
      setServerError(
        'A network error prevented your enquiry from reaching our server. Please verify your connection and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-slate-50 py-20 lg:py-28 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Enquiry Context */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-sky-700">Contact Us</p>
            <h2
              id="contact-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
            >
              Let&apos;s Start a Conversation.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Have a business challenge, technology requirement, partnership opportunity, or digital
              product idea? Contact CNT Business Partners to explore how we can help turn your
              requirements into practical digital solutions.
            </p>

            <div className="mt-10 border-t border-slate-200 pt-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">Official Contact Email</h3>
                  <a
                    href={`mailto:${COMPANY.officialEmail}`}
                    className="mt-1 inline-block text-sm sm:text-base font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2 break-all"
                  >
                    {COMPANY.officialEmail}
                  </a>
                  <p className="mt-1 text-xs text-slate-500">
                    Click to open your email application, or submit your enquiry directly using the
                    form.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700">
                  <Globe2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">Geographic Coverage</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {COMPANY.legalName} serves organisations across South Africa, Africa, and
                    international markets.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sky-700">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">Direct Enquiry Routing</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    All Contact Us form submissions are delivered directly to{' '}
                    <span className="font-medium text-slate-800">{COMPANY.officialEmail}</span> with
                    your email address set as the reply-to address for prompt direct response.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-xs font-semibold text-slate-500">Quick-Select Enquiry Topic</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ENQUIRY_TYPES.slice(1, 6).map((type) => {
                  const isActive = form.enquiryType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField('enquiryType', type)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-slate-950 text-white'
                          : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-500 hover:text-sky-700'
                      }`}
                    >
                      {type.split(' — ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Corporate Contact Form */}
          <div className="lg:col-span-7 rounded-xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10">
            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="py-6 space-y-5"
              >
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7 shrink-0" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-slate-950">Enquiry Sent Successfully</h3>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  {receipt.message}
                </p>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Delivered To</span>
                    <span className="font-semibold text-slate-950 break-all">
                      {receipt.recipientEmail}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Reference Number</span>
                    <span className="font-mono font-semibold text-slate-950 tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-slate-500">Timestamp</span>
                    <span className="font-mono text-xs text-slate-700 tabular-nums">
                      {new Date(receipt.receivedAt).toLocaleString()}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-600 transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {serverError && (
                  <div
                    role="alert"
                    className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="h-5 w-5 text-red-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{serverError}</span>
                    </div>
                    <div className="pl-8">
                      <a
                        href={`mailto:${COMPANY.officialEmail}?subject=${encodeURIComponent(
                          `${form.enquiryType}${form.company ? ` — ${form.company}` : ''}`,
                        )}&body=${encodeURIComponent(
                          `Name: ${form.fullName}\nCompany: ${form.company}\nTelephone: ${form.telephone || 'Not provided'}\n\n${form.message}`,
                        )}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-red-900 hover:text-red-700 underline underline-offset-2"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Open Email to {COMPANY.officialEmail}</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Hidden Honeypot Anti-Spam Input */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => updateField('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Full Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={120}
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'error-fullName' : undefined}
                      placeholder="Your full name"
                      className={`mt-1.5 block w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none ${
                        fieldErrors.fullName ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p id="error-fullName" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Company / Organisation{' '}
                      <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      required
                      autoComplete="organization"
                      maxLength={160}
                      value={form.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={fieldErrors.company ? 'error-company' : undefined}
                      placeholder="Your company or organisation"
                      className={`mt-1.5 block w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none ${
                        fieldErrors.company ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {fieldErrors.company && (
                      <p id="error-company" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Email Address <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'error-email' : undefined}
                      placeholder="name@organisation.com"
                      className={`mt-1.5 block w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none ${
                        fieldErrors.email ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p id="error-email" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-telephone"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Telephone Number <span className="text-xs font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="contact-telephone"
                      name="telephone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      value={form.telephone}
                      onChange={(e) => updateField('telephone', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.telephone)}
                      aria-describedby={fieldErrors.telephone ? 'error-telephone' : undefined}
                      placeholder="+27 ..."
                      className={`mt-1.5 block w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none ${
                        fieldErrors.telephone ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                      }`}
                    />
                    {fieldErrors.telephone && (
                      <p id="error-telephone" className="mt-1 text-xs font-medium text-red-600">
                        {fieldErrors.telephone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-enquiryType"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Subject / Enquiry Type{' '}
                    <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <select
                    id="contact-enquiryType"
                    name="enquiryType"
                    required
                    value={form.enquiryType}
                    onChange={(e) => updateField('enquiryType', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.enquiryType)}
                    aria-describedby={fieldErrors.enquiryType ? 'error-enquiryType' : undefined}
                    className={`mt-1.5 block w-full min-h-[44px] rounded-md border px-3.5 py-2.5 text-sm text-slate-950 focus:border-sky-600 focus:outline-none ${
                      fieldErrors.enquiryType ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.enquiryType && (
                    <p id="error-enquiryType" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.enquiryType}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Message <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {form.message.length}/3000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={3000}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'error-message' : undefined}
                    placeholder="Tell us about your business challenge, platform interest, or digital transformation goals..."
                    className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none ${
                      fieldErrors.message ? 'border-red-400 bg-red-50/30' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p id="error-message" className="mt-1 text-xs font-medium text-red-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <p className="text-xs text-slate-500 max-w-sm">
                    Submitted details are handled responsibly under our Privacy Policy solely to
                    respond to your enquiry.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    <span>{isSubmitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
