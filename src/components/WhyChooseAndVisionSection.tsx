import { ArrowRight } from 'lucide-react';
import { COMPANY, CORPORATE_ADVANTAGES } from '../data/ecosystemData';

interface WhyChooseAndVisionSectionProps {
  onExploreSolutions: () => void;
  onContactUs: () => void;
}

export function WhyChooseAndVisionSection({
  onExploreSolutions,
  onContactUs,
}: WhyChooseAndVisionSectionProps) {
  return (
    <>
      {/* Why Choose CNT Business Partners */}
      <section aria-labelledby="why-choose-heading" className="bg-white py-20 lg:py-28 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sky-700">Why Choose CNT Business Partners</p>
            <h2
              id="why-choose-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
            >
              Building Technology That Creates Business Value.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-slate-200">
            {CORPORATE_ADVANTAGES.map((advantage) => (
              <div
                key={advantage.index}
                className="py-8 pr-0 md:pr-8 border-b border-slate-200 flex flex-col justify-start"
              >
                <span className="font-mono text-xs font-medium text-sky-700 tabular-nums">
                  {advantage.index}
                </span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-950">
                  {advantage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Vision, Mission & Commitment */}
      <section
        id="vision"
        aria-labelledby="vision-heading"
        className="bg-[#070D1B] py-20 lg:py-28 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sky-400">Corporate Direction</p>
            <h2
              id="vision-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]"
            >
              Our Vision, Mission &amp; Commitment
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-7 sm:p-8">
              <p className="text-xs font-semibold text-sky-400">01 · Our Vision</p>
              <h3 className="mt-3 text-xl font-bold text-white">Leading Digital Innovation</h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                &ldquo;{COMPANY.vision}&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-7 sm:p-8">
              <p className="text-xs font-semibold text-sky-400">02 · Our Mission</p>
              <h3 className="mt-3 text-xl font-bold text-white">Accessible, Practical Technology</h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                &ldquo;{COMPANY.mission}&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-7 sm:p-8">
              <p className="text-xs font-semibold text-sky-400">03 · Our Commitment</p>
              <h3 className="mt-3 text-xl font-bold text-white">Excellence &amp; Accountability</h3>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                &ldquo;{COMPANY.commitment}&rdquo;
              </p>
            </div>
          </div>

          {/* Prominent Call-to-Action Band */}
          <div className="mt-16 rounded-xl border border-sky-500/30 bg-gradient-to-br from-[#0C1D38] via-[#0B1426] to-[#0A192F] p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold text-sky-300">
                  {COMPANY.brandName} · {COMPANY.supportingStatement}
                </p>
                <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                  Let&apos;s Transform Your Business Through Technology.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-2xl">
                  Whether you are looking to improve business operations, automate processes,
                  develop a digital product, or explore intelligent technology solutions, CNT
                  Business Partners is ready to help you move forward.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
                <button
                  type="button"
                  onClick={onExploreSolutions}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-slate-600 bg-transparent px-5 py-3 text-sm font-semibold text-white hover:border-sky-400 hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Our Solutions
                </button>
                <button
                  type="button"
                  onClick={onContactUs}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact CNT Business Partners</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
