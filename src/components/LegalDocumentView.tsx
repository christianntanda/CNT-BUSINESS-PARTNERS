import { ArrowLeft, Mail } from 'lucide-react';
import { COMPANY } from '../data/ecosystemData';
import { LEGAL_DOCUMENTS, type LegalDocSlug } from '../data/legalData';

interface LegalDocumentViewProps {
  slug: LegalDocSlug;
  onSelectLegal: (slug: LegalDocSlug) => void;
  onBackHome: () => void;
  onContactUs: () => void;
}

const LEGAL_TABS: { slug: LegalDocSlug; label: string }[] = [
  { slug: 'privacy-policy', label: 'Privacy Policy' },
  { slug: 'terms-and-conditions', label: 'Terms and Conditions' },
  { slug: 'cookie-policy', label: 'Cookie Policy' },
];

export function LegalDocumentView({
  slug,
  onSelectLegal,
  onBackHome,
  onContactUs,
}: LegalDocumentViewProps) {
  const doc = LEGAL_DOCUMENTS[slug];

  return (
    <div className="bg-white min-h-[70vh]">
      <section className="bg-[#070D1B] text-white py-14 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to CNT Business Partners</span>
          </button>

          <p className="mt-6 text-xs font-medium text-sky-400">
            {COMPANY.legalName} · Legal Governance · Effective {doc.effectiveDate}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {doc.title}
          </h1>
          <p className="mt-3 text-base text-slate-300 max-w-2xl">{doc.subtitle}</p>

          {/* Document Switcher */}
          <div className="mt-8 flex flex-wrap gap-2">
            {LEGAL_TABS.map((tab) => {
              const isActive = tab.slug === slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => onSelectLegal(tab.slug)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-sky-500 text-slate-950'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {doc.sections.map((section) => (
              <div key={section.heading} className="border-b border-slate-200 pb-8 last:border-b-0">
                <h2 className="text-xl font-bold tracking-tight text-slate-950">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 space-y-2 text-sm sm:text-base text-slate-600 list-disc pl-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-950">Questions About This Policy?</h3>
              <p className="mt-1 text-sm text-slate-600">
                Email{' '}
                <a
                  href={`mailto:${COMPANY.officialEmail}`}
                  className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-900 underline underline-offset-2"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{COMPANY.officialEmail}</span>
                </a>{' '}
                or reach out through our official enquiry form.
              </p>
            </div>
            <button
              type="button"
              onClick={onContactUs}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-slate-950 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
