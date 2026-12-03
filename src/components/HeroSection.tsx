import { ArrowRight } from 'lucide-react';
import { COMPANY, MEDIA_ASSETS } from '../data/ecosystemData';
import { CorporateImage } from './CorporateImage';

interface HeroSectionProps {
  onExploreSolutions: () => void;
  onPartnerWithUs: () => void;
}

export function HeroSection({ onExploreSolutions, onPartnerWithUs }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#070D1B] text-white overflow-hidden"
    >
      {/* Subtle architectural gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(29,78,216,0.12),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Corporate Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-sky-300/90 mb-5">
              {COMPANY.legalName}
              <span aria-hidden="true" className="mx-2 text-slate-600">
                ·
              </span>
              <span className="text-slate-300">{COMPANY.geographicScope}</span>
            </p>

            <h1
              id="hero-heading"
              className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white max-w-xl"
            >
              {COMPANY.heroHeadline}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl tracking-[0.01em]">
              {COMPANY.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreSolutions}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onPartnerWithUs}
                className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-slate-600 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:border-sky-400 hover:bg-slate-800/60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Partner With Us
              </button>
            </div>
          </div>

          {/* Right Column: Custom Corporate Ecosystem Illustration */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0C162C] aspect-[16/10] lg:aspect-auto lg:min-h-[400px]">
              <CorporateImage
                src={MEDIA_ASSETS.hero.src}
                alt={MEDIA_ASSETS.hero.alt}
                priority
                fallbackTitle="CNT Business Partners Digital Ecosystem"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070D1B]/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-sky-300">
                  Flagship Technology Ecosystem
                </p>
                <p className="mt-1 text-sm text-slate-200 max-w-md">
                  CNTPartner OS Builder · CNTEstates · CNTCollect · CNTAds
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Brand Positioning Strip below Hero Split */}
        <div className="mt-14 pt-8 border-t border-slate-800/90 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-medium text-sky-400">Corporate Mission</p>
            <p className="mt-1.5 text-sm font-medium text-slate-200 leading-snug">
              {COMPANY.tagline}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-sky-400">Business Focus</p>
            <p className="mt-1.5 text-sm font-medium text-slate-200 leading-snug">
              {COMPANY.supportingStatement}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-sky-400">Flagship Engine</p>
            <p className="mt-1.5 text-sm font-medium text-slate-200 leading-snug">
              CNTPartner OS Builder — Intent-to-Outcome Operating System
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-sky-400">Delivery Footprint</p>
            <p className="mt-1.5 text-sm font-medium text-slate-200 leading-snug">
              Serving organisations across South Africa, Africa, and global markets
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
