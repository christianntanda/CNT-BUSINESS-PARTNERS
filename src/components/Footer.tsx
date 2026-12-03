import { Mail } from 'lucide-react';
import { COMPANY, DIGITAL_PRODUCTS, type DigitalProduct } from '../data/ecosystemData';
import type { LegalDocSlug } from '../data/legalData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectProduct: (product: DigitalProduct) => void;
  onSelectLegal: (slug: LegalDocSlug) => void;
}

export function Footer({
  onNavigateSection,
  onSelectProduct,
  onSelectLegal,
}: FooterProps) {
  return (
    <footer className="bg-[#050914] text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('home');
              }}
              className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-white hover:text-sky-300 transition-colors"
            >
              <BrandMark className="h-8 w-8 shrink-0" />
              <span>CNT BUSINESS PARTNERS (Pty) Ltd</span>
            </a>

            <p className="mt-4 text-sm font-medium text-sky-300/95">
              &ldquo;{COMPANY.tagline}&rdquo;
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 max-w-sm">
              Building an expanding ecosystem of intelligent digital products, software platforms,
              and technology-driven services powered by CNTPartner OS Builder.
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'about', label: 'About Us' },
                { id: 'vision', label: 'Our Vision & Mission' },
                { id: 'services', label: 'Our Services' },
                { id: 'industries', label: 'Industries We Serve' },
                { id: 'contact', label: 'Contact Us' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.id);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Digital Products */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white">Digital Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DIGITAL_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a
                    href={`/products/${product.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProduct(product);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white">Legal</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { slug: 'privacy-policy' as const, label: 'Privacy Policy' },
                { slug: 'terms-and-conditions' as const, label: 'Terms and Conditions' },
                { slug: 'cookie-policy' as const, label: 'Cookie Policy' },
              ].map((item) => (
                <li key={item.slug}>
                  <a
                    href={`/legal/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLegal(item.slug);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Us — Verified Official Contact Information */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold text-white">Connect With Us</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <a
                href={`mailto:${COMPANY.officialEmail}`}
                className="inline-flex items-start gap-2 font-medium text-sky-400 hover:text-sky-300 transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY.officialEmail}</span>
              </a>
              <p>South Africa · Serving Africa &amp; International Markets</p>
              <p>
                Or use our{' '}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }}
                  className="text-slate-200 hover:text-white underline underline-offset-2"
                >
                  Contact Us form
                </a>{' '}
                for platform and partnership enquiries.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; 2026 CNT Business Partners (Pty) Ltd. All Rights Reserved.</p>
          <p>{COMPANY.supportingStatement}</p>
        </div>
      </div>
    </footer>
  );
}
