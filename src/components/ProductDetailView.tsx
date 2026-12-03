import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { DIGITAL_PRODUCTS, type DigitalProduct } from '../data/ecosystemData';
import { CorporateImage } from './CorporateImage';

interface ProductDetailViewProps {
  product: DigitalProduct;
  onBackHome: () => void;
  onEnquire: (enquiryType: string, note: string) => void;
  onSelectProduct: (product: DigitalProduct) => void;
}

export function ProductDetailView({
  product,
  onBackHome,
  onEnquire,
  onSelectProduct,
}: ProductDetailViewProps) {
  const otherProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <div className="bg-white">
      {/* Product Hero Band */}
      <section className="bg-[#070D1B] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Platforms</span>
          </button>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-sky-400">{product.category}</p>
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                {product.name}
              </h1>
              <p className="mt-4 text-base sm:text-lg font-medium text-sky-200">
                &ldquo;{product.tagline}&rdquo;
              </p>

              <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {product.fullPositioning.map((para, index) => (
                  <p key={index}>{para}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onEnquire(product.enquiryType, product.name)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire About {product.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {product.externalUrl && (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-slate-600 px-5 py-3 text-sm font-semibold text-white hover:border-sky-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Platform Website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div
                className={`w-full overflow-hidden rounded-xl border border-slate-800 bg-[#0C162C] ${
                  product.isFlagship ? 'aspect-video' : 'aspect-[4/3]'
                }`}
              >
                <CorporateImage
                  src={product.image}
                  alt={product.imageAlt}
                  priority
                  fallbackTitle={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Capabilities & Business Value */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-sky-700">Platform Capabilities</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Complete Capability Overview
              </h2>

              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.capabilities.map((capability, idx) => (
                  <li
                    key={capability}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <Check
                      className="h-4 w-4 text-sky-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm font-medium text-slate-900 mt-0.5">{capability}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <p className="text-xs font-semibold text-sky-700">Business Value</p>
                <h3 className="mt-2 text-xl font-bold text-slate-950">
                  Measurable Operational Impact
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {product.businessValue}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold text-sky-700">Ecosystem Context</p>
                <h3 className="mt-2 text-xl font-bold text-slate-950">
                  {product.ecosystemRole}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {product.ecosystemScope}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Platforms in the Ecosystem */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-sky-700">CNT Business Partners Ecosystem</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950">
                Explore Other Digital Platforms
              </h2>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="text-sm font-semibold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
            >
              Return to Corporate Overview
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProducts.map((other) => (
              <div
                key={other.id}
                className="flex flex-col justify-between rounded-xl bg-white border border-slate-200 p-6 hover:border-sky-400/70 transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-sky-700">{other.ecosystemLabel}</p>
                  <h3 className="mt-2 text-lg font-bold text-slate-950">{other.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {other.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(other)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-sky-700 transition-colors cursor-pointer"
                  >
                    <span>{other.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
