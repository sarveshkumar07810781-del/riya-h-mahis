import { ArrowUpRight } from 'lucide-react';
import { PRIME_MARKETS, PrimeMarket } from '../data/advisoryData';
import { ResilientImage } from './ResilientImage';

interface PrimeMarketsProps {
  onSelectMarket: (market: PrimeMarket) => void;
}

export function PrimeMarkets({ onSelectMarket }: PrimeMarketsProps) {
  return (
    <section id="markets" className="bg-[#FAF7F0] py-20 text-[#0E2921] lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0E2921]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6D32] uppercase">
              Curated Jurisdictions
            </p>
            <h2
              className="mt-3 font-display font-semibold tracking-[-0.01em] text-[#07211A] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.1 }}
            >
              Prime Markets
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0E2921]/78 sm:text-base">
            Focused advisory featuring Harmony Heights in Bahadurgarh alongside high-growth NCR
            commercial and luxury corridors—selected for visibility, livability, and capital
            liquidity.
          </p>
        </div>

        {/* 4 Luxury Market Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PRIME_MARKETS.map((market) => (
            <article
              key={market.id}
              className="group flex flex-col border border-[#0E2921]/12 bg-[#F2ECE0] transition-colors duration-200 hover:border-[#8C6D32]/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#07211A]">
                <ResilientImage
                  src={market.image}
                  alt={market.imageAlt}
                  fallbackTitle={market.city}
                  fallbackSubtitle={market.corridor}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#8C6D32] uppercase">
                    {market.corridor}
                  </p>

                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl font-semibold text-[#07211A]">
                      {market.city}
                    </h3>
                  </div>

                  <p className="mt-2 text-base font-medium text-[#0E2921]">
                    {market.headline}
                  </p>

                  {/* Key Metrics */}
                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#0E2921]/12 py-4">
                    {market.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-xs tracking-[0.06em] text-[#0E2921]/65 uppercase">
                          {metric.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#07211A] tabular-nums sm:text-base">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Investment Highlights */}
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#0E2921]/82">
                    {market.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-px w-3 shrink-0 bg-[#8C6D32]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectMarket(market)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between border border-[#07211A] bg-[#07211A] px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#FAF7F0] uppercase transition-colors duration-200 hover:bg-[#11382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32] sm:w-auto sm:gap-6"
                  >
                    <span>Explore Properties</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#E3CC98]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
