import { ArrowRight } from 'lucide-react';
import { COMPANY } from '../data/ecosystemData';

interface AboutSectionProps {
  onLearnMore: () => void;
}

const IDENTITY_PILLARS = [
  {
    index: '01',
    title: 'Intelligent Software Factory',
    detail:
      'Anchored by CNTPartner OS Builder, our flagship Intent-to-Outcome Operating System built to design, build, orchestrate, and evolve digital systems.',
  },
  {
    index: '02',
    title: 'Expanding Digital Product Portfolio',
    detail:
      'Specialised SaaS platforms — CNTEstates, CNTCollect, and CNTAds — solving focused operational, financial, and creative challenges.',
  },
  {
    index: '03',
    title: 'Practical Digital Transformation',
    detail:
      'Technology-driven services helping SMEs, corporate organisations, and entrepreneurs modernise workflows and achieve measurable business outcomes.',
  },
  {
    index: '04',
    title: 'Built for Growth Across Markets',
    detail:
      'Engineered in South Africa to serve businesses across Africa and international markets with scalable, accessible digital architecture.',
  },
];

export function AboutSection({ onLearnMore }: AboutSectionProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Narrative Introduction */}
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-sky-700">About CNT Business Partners</p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
            >
              {COMPANY.introHeading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 max-w-xl">
              {COMPANY.introParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Structured Editorial Identity Pillars */}
          <div className="lg:col-span-6 border-t border-slate-200">
            {IDENTITY_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="py-6 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm font-medium text-sky-700 tabular-nums">
                    {pillar.index}.
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="text-lg font-semibold text-slate-950">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
