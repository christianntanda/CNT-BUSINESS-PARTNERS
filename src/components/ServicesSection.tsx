import { ArrowRight, Compass, Cpu, Layers, Rocket, Server, Workflow } from 'lucide-react';
import { DIGITAL_SERVICES, MEDIA_ASSETS, type DigitalService } from '../data/ecosystemData';
import { CorporateImage } from './CorporateImage';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: DigitalService['iconName'] }) {
  const props = { className: 'h-5 w-5 text-sky-700', 'aria-hidden': true as const };
  switch (name) {
    case 'Compass':
      return <Compass {...props} />;
    case 'Layers':
      return <Layers {...props} />;
    case 'Cpu':
      return <Cpu {...props} />;
    case 'Workflow':
      return <Workflow {...props} />;
    case 'Server':
      return <Server {...props} />;
    case 'Rocket':
      return <Rocket {...props} />;
  }
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Split: Intro + Bespoke Services Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-semibold text-sky-700">Our Digital Services</p>
            <h2
              id="services-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
            >
              Technology and Digital Services That Move Businesses Forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Beyond our proprietary digital platforms, CNT Business Partners provides
              technology-driven products and services designed to help businesses modernise their
              operations, address operational challenges, and unlock new growth opportunities.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onEnquireService('Digital Services & Transformation')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-600 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex">
            <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[16/9] lg:aspect-auto lg:min-h-[340px]">
              <CorporateImage
                src={MEDIA_ASSETS.services.src}
                alt={MEDIA_ASSETS.services.alt}
                fallbackTitle="CNT Business Partners Digital Services & Automation"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Six Numbered Service Categories */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 border-t border-slate-200 pt-12">
          {DIGITAL_SERVICES.map((service) => (
            <div key={service.id} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                    {service.index}
                  </span>
                </div>

                <p className="mt-5 text-xs font-medium text-sky-700">{service.focusArea}</p>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-950">
                  {service.index}. {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => onEnquireService(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-sky-700 transition-colors cursor-pointer"
                >
                  <span>Enquire about this service</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
