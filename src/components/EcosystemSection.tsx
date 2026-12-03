import { useState } from 'react';
import { ArrowRight, Building2, Cpu, Landmark, Megaphone, Sparkles } from 'lucide-react';
import {
  DIGITAL_PRODUCTS,
  FUTURE_ECOSYSTEM_NODE,
  type DigitalProduct,
} from '../data/ecosystemData';

interface EcosystemSectionProps {
  onSelectProduct: (product: DigitalProduct) => void;
  onDiscussCustomSolution: () => void;
}

type EcosystemNodeId =
  | 'cntpartner-os-builder'
  | 'cntestates'
  | 'cntcollect'
  | 'cntads'
  | 'future-solutions';

interface NodeConfig {
  id: EcosystemNodeId;
  title: string;
  subtitle: string;
  role: string;
  scope: string;
  product?: DigitalProduct;
  x: number;
  y: number;
}

export function EcosystemSection({
  onSelectProduct,
  onDiscussCustomSolution,
}: EcosystemSectionProps) {
  const [selectedId, setSelectedId] = useState<EcosystemNodeId>('cntpartner-os-builder');

  const productById = Object.fromEntries(DIGITAL_PRODUCTS.map((p) => [p.id, p]));

  const nodes: Record<EcosystemNodeId, NodeConfig> = {
    'cntpartner-os-builder': {
      id: 'cntpartner-os-builder',
      title: 'CNTPartner OS Builder',
      subtitle: 'Flagship Platform · Central Technology Engine',
      role: productById['cntpartner-os-builder'].ecosystemRole,
      scope: productById['cntpartner-os-builder'].ecosystemScope,
      product: productById['cntpartner-os-builder'],
      x: 340,
      y: 230,
    },
    cntestates: {
      id: 'cntestates',
      title: 'CNTEstates',
      subtitle: 'Property & Estate Management',
      role: productById['cntestates'].ecosystemRole,
      scope: productById['cntestates'].ecosystemScope,
      product: productById['cntestates'],
      x: 115,
      y: 85,
    },
    cntcollect: {
      id: 'cntcollect',
      title: 'CNTCollect',
      subtitle: 'Accounts Receivable & Recovery',
      role: productById['cntcollect'].ecosystemRole,
      scope: productById['cntcollect'].ecosystemScope,
      product: productById['cntcollect'],
      x: 565,
      y: 85,
    },
    cntads: {
      id: 'cntads',
      title: 'CNTAds',
      subtitle: 'AI Advertising & Creative Studio',
      role: productById['cntads'].ecosystemRole,
      scope: productById['cntads'].ecosystemScope,
      product: productById['cntads'],
      x: 115,
      y: 375,
    },
    'future-solutions': {
      id: 'future-solutions',
      title: FUTURE_ECOSYSTEM_NODE.name,
      subtitle: FUTURE_ECOSYSTEM_NODE.ecosystemLabel,
      role: FUTURE_ECOSYSTEM_NODE.ecosystemRole,
      scope: FUTURE_ECOSYSTEM_NODE.ecosystemScope,
      x: 565,
      y: 375,
    },
  };

  const activeNode = nodes[selectedId];
  const satelliteIds: EcosystemNodeId[] = [
    'cntestates',
    'cntcollect',
    'cntads',
    'future-solutions',
  ];

  const getNodeIcon = (id: EcosystemNodeId) => {
    switch (id) {
      case 'cntpartner-os-builder':
        return Cpu;
      case 'cntestates':
        return Building2;
      case 'cntcollect':
        return Landmark;
      case 'cntads':
        return Megaphone;
      case 'future-solutions':
        return Sparkles;
    }
  };

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="bg-[#070D1B] py-20 lg:py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Narrative Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-sky-400">Our Flagship Technology Ecosystem</p>
            <h2
              id="ecosystem-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]"
            >
              One Intelligent Platform. An Expanding Digital Ecosystem.
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-3 text-sm sm:text-base leading-relaxed text-slate-300">
            <p>
              CNTPartner OS Builder is the central technology platform powering the digital
              innovation vision of CNT Business Partners. Unlike companies that develop isolated
              software solutions, CNT Business Partners is building an integrated digital ecosystem
              in which CNTPartner OS Builder serves as the intelligent foundation for creating and
              evolving digital products, business applications, SaaS platforms, AI-powered services,
              and specialised business solutions.
            </p>
            <p>
              Our existing platforms — including CNTEstates, CNTCollect, and CNTAds — represent
              different applications of our commitment to solving real-world business challenges
              through technology. The ecosystem is designed to expand continuously as new business
              needs, technologies, and opportunities emerge.
            </p>
          </div>
        </div>

        {/* Interactive Diagram + Node Detail Inspector */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Ecosystem Canvas */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0B1426] p-4 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800/80">
              <p className="text-xs font-medium text-slate-300">
                Interactive Ecosystem Architecture · Select any platform node to inspect its role
              </p>
              <span className="text-xs font-mono text-sky-400">5 Ecosystem Nodes</span>
            </div>

            {/* Responsive Interactive SVG Diagram */}
            <div className="relative my-4 w-full">
              <svg
                viewBox="0 0 680 460"
                role="img"
                aria-label="Interactive diagram showing CNTPartner OS Builder at the centre connected to CNTEstates, CNTCollect, CNTAds, and Future Digital Products and Services"
                className="w-full h-auto"
              >
                <defs>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="lineActive" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                </defs>

                {/* Subtle concentric orbital rings */}
                <circle
                  cx="340"
                  cy="230"
                  r="142"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <circle
                  cx="340"
                  cy="230"
                  r="208"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="1"
                  opacity="0.65"
                />
                <circle cx="340" cy="230" r="112" fill="url(#coreGlow)" />

                {/* Connection paths from Flagship Core to Satellite Solutions */}
                {satelliteIds.map((satId) => {
                  const sat = nodes[satId];
                  const isHighlighted =
                    selectedId === satId || selectedId === 'cntpartner-os-builder';
                  return (
                    <g key={satId}>
                      <line
                        x1={340}
                        y1={230}
                        x2={sat.x}
                        y2={sat.y}
                        stroke={isHighlighted ? '#0EA5E9' : '#1E3A5F'}
                        strokeWidth={isHighlighted ? 2 : 1.25}
                        opacity={isHighlighted ? 0.55 : 0.4}
                      />
                      <line
                        x1={340}
                        y1={230}
                        x2={sat.x}
                        y2={sat.y}
                        stroke="url(#lineActive)"
                        strokeWidth={isHighlighted ? 2.25 : 1.25}
                        className="ecosystem-flow"
                        opacity={isHighlighted ? 0.95 : 0.45}
                      />
                    </g>
                  );
                })}

                {/* Satellite Platform Nodes */}
                {satelliteIds.map((satId) => {
                  const sat = nodes[satId];
                  const isSelected = selectedId === satId;
                  const boxWidth = 196;
                  const boxHeight = 82;
                  const rx = sat.x - boxWidth / 2;
                  const ry = sat.y - boxHeight / 2;

                  return (
                    <g
                      key={satId}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`Inspect ${sat.title}: ${sat.subtitle}`}
                      onClick={() => setSelectedId(satId)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(satId);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <rect
                        x={rx}
                        y={ry}
                        width={boxWidth}
                        height={boxHeight}
                        rx="10"
                        fill={isSelected ? '#122544' : '#0E1A30'}
                        stroke={isSelected ? '#38BDF8' : '#253B5E'}
                        strokeWidth={isSelected ? 2 : 1.25}
                      />
                      <text
                        x={sat.x}
                        y={sat.y - 8}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="14"
                        fontWeight="700"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {satId === 'future-solutions' ? 'Future Products' : sat.title}
                      </text>
                      <text
                        x={sat.x}
                        y={sat.y + 14}
                        textAnchor="middle"
                        fill={isSelected ? '#7DD3FC' : '#94A3B8'}
                        fontSize="11"
                        fontWeight="500"
                        fontFamily="Public Sans, sans-serif"
                      >
                        {satId === 'future-solutions'
                          ? '& Digital Services'
                          : sat.subtitle}
                      </text>
                    </g>
                  );
                })}

                {/* Central Flagship Platform Node */}
                <g
                  role="button"
                  tabIndex={0}
                  aria-pressed={selectedId === 'cntpartner-os-builder'}
                  aria-label="Inspect CNTPartner OS Builder flagship platform"
                  onClick={() => setSelectedId('cntpartner-os-builder')}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId('cntpartner-os-builder');
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <rect
                    x={340 - 118}
                    y={230 - 54}
                    width={236}
                    height={108}
                    rx="14"
                    fill={selectedId === 'cntpartner-os-builder' ? '#0C2446' : '#0B1D39'}
                    stroke={selectedId === 'cntpartner-os-builder' ? '#38BDF8' : '#0EA5E9'}
                    strokeWidth={selectedId === 'cntpartner-os-builder' ? 2.5 : 1.75}
                  />
                  <text
                    x="340"
                    y="212"
                    textAnchor="middle"
                    fill="#38BDF8"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="Public Sans, sans-serif"
                  >
                    FLAGSHIP TECHNOLOGY ENGINE
                  </text>
                  <text
                    x="340"
                    y="236"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="16"
                    fontWeight="800"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    CNTPartner OS Builder
                  </text>
                  <text
                    x="340"
                    y="257"
                    textAnchor="middle"
                    fill="#CBD5E1"
                    fontSize="11"
                    fontWeight="500"
                    fontFamily="Public Sans, sans-serif"
                  >
                    Intent-to-Outcome Operating System
                  </text>
                </g>
              </svg>
            </div>

            {/* Quick Accessible Node Selector Buttons */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
              {(Object.keys(nodes) as EcosystemNodeId[]).map((id) => {
                const node = nodes[id];
                const isSelected = selectedId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedId(id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}
                  >
                    {id === 'future-solutions' ? 'Future Solutions' : node.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Node Detail Inspector */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0B1426] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {(() => {
                const Icon = getNodeIcon(activeNode.id);
                return (
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-sky-400">{activeNode.subtitle}</p>
                      <h3 className="text-xl font-bold text-white">{activeNode.title}</h3>
                    </div>
                  </div>
                );
              })()}

              <div className="mt-6 pt-6 border-t border-slate-800 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Role in Ecosystem</p>
                  <p className="mt-1 text-sm font-medium text-slate-100">{activeNode.role}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-400">Operational Scope</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">{activeNode.scope}</p>
                </div>

                {activeNode.product && (
                  <div>
                    <p className="text-xs font-semibold text-slate-400">Highlighted Capabilities</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                      {activeNode.product.capabilities.slice(0, 4).map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-sky-400">
                            ·
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
              {activeNode.product ? (
                <button
                  type="button"
                  onClick={() => onSelectProduct(activeNode.product!)}
                  className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
                >
                  <span>{activeNode.product.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onDiscussCustomSolution}
                  className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition-colors cursor-pointer"
                >
                  <span>Discuss a New Digital Product</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Architectural note: CNTPartner OS Builder, CNTEstates, CNTCollect, and CNTAds
                form an integrated technology and product portfolio. Each specialised platform is
                purpose-built for its domain rather than tied to a single shared database or
                monolithic runtime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
