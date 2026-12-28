import { ArrowDownRight, Phone } from 'lucide-react';
import { HERO_IMAGE } from '../data/advisoryData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#C8A96A]/20 bg-[#07211A] text-[#FAF7F0]"
    >
      <div className="mx-auto max-w-7xl px-5 pt-12 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
        {/* Balanced 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.26em] text-[#E3CC98] uppercase">
              LUXURY • LIFESTYLE • LEGACY
            </p>

            <h1
              className="mt-5 font-display font-semibold tracking-[-0.015em] text-[#FAF7F0] [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.35rem, 4.1vw, 3.85rem)',
                lineHeight: 1.07,
              }}
            >
              Curating Luxury Homes &amp; Smart Real Estate Investments
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed font-normal tracking-[0.01em] text-[#FAF7F0]/82 sm:text-lg">
              Building Tomorrow, Today • Bahadurgarh &amp; NCR Commercial &amp; Luxury Spaces
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href="tel:+919127655555"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#168A4A] px-6 py-3.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors duration-200 hover:bg-[#12733D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3CC98]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Direct Desk</span>
              </a>

              <a
                href="#markets"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap border-b border-[#C8A96A]/50 py-2 text-xs font-semibold tracking-[0.14em] text-[#E3CC98] uppercase transition-colors duration-200 hover:border-[#E3CC98] hover:text-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
              >
                <span>Explore Prime Markets</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Architectural Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden border border-[#C8A96A]/30 bg-[#0B2B22] sm:min-h-[380px] lg:min-h-[480px]">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Avenue Star Realty"
                fallbackSubtitle="Building Tomorrow, Today"
                className="aspect-[16/9] h-full w-full object-cover lg:aspect-auto lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07211A]/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Advisory Practice Strip */}
        <div className="mt-14 grid grid-cols-1 border-t border-[#C8A96A]/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-b border-[#C8A96A]/15 py-4 sm:border-r sm:pr-6 lg:border-b-0">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C8A96A] uppercase">
              01 · Cross-Market Reach
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF7F0] tabular-nums">
              4 Prime Corridors
            </p>
            <p className="mt-1 text-sm text-[#FAF7F0]/72">
              Bahadurgarh, Gurgaon, Dwarka Exp. &amp; Faridabad
            </p>
          </div>

          <div className="border-b border-[#C8A96A]/15 py-4 sm:px-6 lg:border-r lg:border-b-0">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C8A96A] uppercase">
              02 · Legal Diligence
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF7F0] tabular-nums">
              RERA Vetted
            </p>
            <p className="mt-1 text-sm text-[#FAF7F0]/72">
              Verified titles, escrow &amp; developer track records
            </p>
          </div>

          <div className="border-b border-[#C8A96A]/15 py-4 sm:border-r sm:pr-6 lg:border-b-0 lg:px-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C8A96A] uppercase">
              03 · Commercial &amp; Luxury
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF7F0] tabular-nums">
              Retail &amp; Studios
            </p>
            <p className="mt-1 text-sm text-[#FAF7F0]/72">
              Harmony Heights shops, serviced studios &amp; homes
            </p>
          </div>

          <div className="py-4 sm:pl-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#C8A96A] uppercase">
              04 · Priority Inventory
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#FAF7F0] tabular-nums">
              Off-Market Access
            </p>
            <p className="mt-1 text-sm text-[#FAF7F0]/72">
              Pre-launch anchor pricing &amp; private resales
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
