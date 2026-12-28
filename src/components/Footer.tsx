import { Phone } from 'lucide-react';
import { DISPLAY_PHONE } from '../data/advisoryData';

export function Footer() {

  return (
    <footer className="border-t border-[#C8A96A]/25 bg-[#051812] text-[#FAF7F0]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start justify-between gap-10 border-b border-[#C8A96A]/15 pb-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.18em] text-[#FAF7F0]">
              AVENUE STAR REALTY
            </p>
            <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#C8A96A] uppercase">
              Building Tomorrow, Today
            </p>
            <p className="mt-4 text-sm font-medium tracking-[0.06em] text-[#FAF7F0]/85">
              Bahadurgarh • Gurgaon • Dwarka Expressway • Faridabad
            </p>
          </div>

          {/* Navigation Mirror */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-col gap-2.5 text-sm text-[#FAF7F0]/78 md:col-span-3"
          >
            <p className="mb-1 text-xs font-semibold tracking-[0.16em] text-[#C8A96A] uppercase">
              Navigation
            </p>
            <a href="#markets" className="transition-colors hover:text-[#E3CC98]">
              Prime Markets
            </a>
            <a href="#advisory" className="transition-colors hover:text-[#E3CC98]">
              Advisory Services
            </a>
            <a href="#why-us" className="transition-colors hover:text-[#E3CC98]">
              Why Invest With Avenue Star Realty
            </a>
            <a href="#consultation" className="transition-colors hover:text-[#E3CC98]">
              Private Consultation
            </a>
          </nav>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C8A96A] uppercase">
              Private Advisory Desk
            </p>
            <div className="mt-3 space-y-3">
              <a
                href="tel:+919127655555"
                className="inline-flex min-h-[44px] items-center gap-2.5 text-lg font-semibold tracking-wide text-[#FAF7F0] tabular-nums transition-colors hover:text-[#E3CC98]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C8A96A]" aria-hidden="true" />
                <span>{DISPLAY_PHONE}</span>
              </a>
              <div>
                <a
                  href="tel:+919127655555"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#168A4A] bg-[#168A4A]/20 px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#FAF7F0] uppercase transition-colors hover:bg-[#168A4A]"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call Direct Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#FAF7F0]/55 sm:flex-row sm:items-center">
          <p>© 2026 Avenue Star Realty. All rights reserved.</p>
          <p>Designed by Prince Kumar</p>
          <p>Commercial &amp; Luxury Real Estate Advisory · Building Tomorrow, Today</p>
        </div>
      </div>
    </footer>
  );
}
