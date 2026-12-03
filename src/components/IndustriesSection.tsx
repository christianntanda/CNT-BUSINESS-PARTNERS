import {
  Briefcase,
  Building,
  Building2,
  Globe,
  KeyRound,
  Landmark,
  Lightbulb,
  Megaphone,
  Scale,
  Store,
} from 'lucide-react';
import { INDUSTRIES, type IndustrySector } from '../data/ecosystemData';

function IndustryIcon({ name }: { name: IndustrySector['iconName'] }) {
  const props = { className: 'h-5 w-5 text-sky-700', 'aria-hidden': true as const };
  switch (name) {
    case 'Building2':
      return <Building2 {...props} />;
    case 'Landmark':
      return <Landmark {...props} />;
    case 'Store':
      return <Store {...props} />;
    case 'Briefcase':
      return <Briefcase {...props} />;
    case 'Building':
      return <Building {...props} />;
    case 'Scale':
      return <Scale {...props} />;
    case 'KeyRound':
      return <KeyRound {...props} />;
    case 'Megaphone':
      return <Megaphone {...props} />;
    case 'Lightbulb':
      return <Lightbulb {...props} />;
    case 'Globe':
      return <Globe {...props} />;
  }
}

export function IndustriesSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="bg-slate-50 py-20 lg:py-28 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-sky-700">Industries We Serve</p>
            <h2
              id="industries-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
            >
              Technology Solutions Across Business Sectors.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-slate-600">
              CNT Business Partners develops adaptable digital platforms and business technology
              solutions designed for organisations of varying scales and operational models across
              South Africa, Africa, and international markets.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.id}
              className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-5 transition-colors duration-150 hover:border-sky-400/70"
            >
              <div>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 border border-slate-200">
                  <IndustryIcon name={industry.iconName} />
                </div>
                <h3 className="mt-4 text-base font-bold tracking-tight text-slate-950 leading-snug">
                  {industry.name}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {industry.summary}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-sky-700">
                {industry.relevantSolutions}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
