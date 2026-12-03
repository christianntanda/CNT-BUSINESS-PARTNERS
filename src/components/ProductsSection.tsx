import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { DIGITAL_PRODUCTS, type DigitalProduct } from '../data/ecosystemData';
import { CorporateImage } from './CorporateImage';

interface ProductsSectionProps {
  onSelectProduct: (product: DigitalProduct) => void;
  onEnquireProduct: (enquiryType: string) => void;
}

export function ProductsSection({ onSelectProduct, onEnquireProduct }: ProductsSectionProps) {
  const flagship = DIGITAL_PRODUCTS.find((p) => p.isFlagship) ?? DIGITAL_PRODUCTS[0];
  const specialisedProducts = DIGITAL_PRODUCTS.filter((p) => p.id !== flagship.id);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="bg-slate-50 py-20 lg:py-28 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-sky-700">Products &amp; Platforms</p>
          <h2
            id="products-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 leading-[1.15]"
          >
            Our Digital Products &amp; Technology Platforms
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Discover our growing ecosystem of intelligent digital platforms, designed to solve
            business challenges, improve operational performance, and unlock new opportunities.
          </p>
        </div>

        {/* Flagship Spotlight: CNTPartner OS Builder */}
        <article
          aria-labelledby="flagship-product-heading"
          className="mt-12 overflow-hidden rounded-xl bg-[#070D1B] text-white border border-slate-800"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Flagship Visual — Full 16:9 Composition Preserved */}
            <div className="lg:col-span-6 bg-[#060B17] flex items-center justify-center p-4 sm:p-6 lg:p-8 lg:border-r border-slate-800/80">
              <div className="w-full overflow-hidden rounded-lg border border-slate-800/90 bg-[#050914] aspect-video">
                <CorporateImage
                  src={flagship.image}
                  alt={flagship.imageAlt}
                  fallbackTitle={flagship.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Flagship Content */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-sky-300 tracking-wide">
                  {flagship.category}
                </p>

                <h3
                  id="flagship-product-heading"
                  className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white"
                >
                  {flagship.name}
                </h3>

                <p className="mt-2 text-sm sm:text-base font-medium text-sky-300/95">
                  &ldquo;{flagship.tagline}&rdquo;
                </p>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-300">
                  {flagship.shortDescription}
                </p>

                <div className="mt-6 pt-6 border-t border-slate-800">
                  <p className="text-xs font-semibold text-slate-400">Core Capabilities</p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-slate-200">
                    {flagship.capabilities.slice(0, 8).map((capability) => (
                      <li key={capability} className="flex items-start gap-2">
                        <Check
                          className="h-4 w-4 text-sky-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800">
                  <p className="text-xs font-semibold text-slate-400">Business Value</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {flagship.businessValue}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(flagship)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{flagship.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onEnquireProduct(flagship.enquiryType)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-slate-700 px-5 py-2.5 text-sm font-semibold text-white hover:border-sky-400 hover:bg-slate-800/70 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request Platform Briefing
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Specialised Ecosystem Platforms */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {specialisedProducts.map((product) => (
            <article
              key={product.id}
              aria-labelledby={`product-${product.id}`}
              className="flex flex-col overflow-hidden rounded-xl bg-white border border-slate-200 transition-colors duration-200 hover:border-sky-400/70"
            >
              {/* 4:3 Custom Product Illustration */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C162C]">
                <CorporateImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-xs font-medium text-sky-700">{product.category}</p>

                  <h3
                    id={`product-${product.id}`}
                    className="mt-2 text-xl font-bold tracking-tight text-slate-950"
                  >
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-xs font-medium text-slate-500">
                    &ldquo;{product.tagline}&rdquo;
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {product.shortDescription}
                  </p>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500">Key Capabilities</p>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                      {product.capabilities.slice(0, 5).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <Check
                            className="h-4 w-4 text-sky-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500">Business Benefit</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {product.businessValue}
                    </p>
                  </div>
                </div>

                <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{product.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {product.externalUrl ? (
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-sky-900 whitespace-nowrap"
                    >
                      <span>Visit Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onEnquireProduct(product.enquiryType)}
                      className="text-xs font-semibold text-slate-600 hover:text-sky-700 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Enquire
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
