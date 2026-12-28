import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookConsultation: () => void;
}

export function Navbar({ onBookConsultation }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C8A96A]/20 bg-[#07211A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single clean monogram + wordmark */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          aria-label="Avenue Star Realty Home"
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="34"
              height="34"
              stroke="#C8A96A"
              strokeWidth="1.2"
            />
            <rect
              x="4"
              y="4"
              width="28"
              height="28"
              stroke="#C8A96A"
              strokeOpacity="0.35"
              strokeWidth="0.75"
            />
            <text
              x="18"
              y="22.5"
              textAnchor="middle"
              fill="#E3CC98"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="12.5"
              fontWeight="600"
              letterSpacing="1.2"
            >
              ASR
            </text>
          </svg>
          <span className="font-display text-lg font-semibold tracking-[0.18em] text-[#FAF7F0] sm:text-xl">
            AVENUE STAR REALTY
          </span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <a
            href="#markets"
            className="shrink-0 whitespace-nowrap text-xs font-medium tracking-[0.12em] text-[#FAF7F0]/80 uppercase transition-colors duration-200 hover:text-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          >
            Prime Markets
          </a>
          <a
            href="#advisory"
            className="shrink-0 whitespace-nowrap text-xs font-medium tracking-[0.12em] text-[#FAF7F0]/80 uppercase transition-colors duration-200 hover:text-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          >
            Advisory
          </a>
          <a
            href="#why-us"
            className="shrink-0 whitespace-nowrap text-xs font-medium tracking-[0.12em] text-[#FAF7F0]/80 uppercase transition-colors duration-200 hover:text-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          >
            Why Us
          </a>
          <a
            href="#consultation"
            className="shrink-0 whitespace-nowrap text-xs font-medium tracking-[0.12em] text-[#FAF7F0]/80 uppercase transition-colors duration-200 hover:text-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onBookConsultation}
            className="hidden min-h-[40px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border border-[#C8A96A] bg-[#C8A96A] px-5 py-2 text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase transition-colors duration-200 hover:bg-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3CC98] sm:inline-flex"
          >
            Book Private Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#C8A96A]/35 text-[#FAF7F0] transition-colors hover:border-[#C8A96A] hover:text-[#E3CC98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A96A] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#C8A96A]/20 bg-[#07211A] px-5 py-5 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('markets')}
              className="min-h-[44px] cursor-pointer border-b border-[#C8A96A]/15 text-left text-sm font-medium tracking-[0.12em] text-[#FAF7F0] uppercase transition-colors hover:text-[#E3CC98]"
            >
              Prime Markets
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('advisory')}
              className="min-h-[44px] cursor-pointer border-b border-[#C8A96A]/15 text-left text-sm font-medium tracking-[0.12em] text-[#FAF7F0] uppercase transition-colors hover:text-[#E3CC98]"
            >
              Advisory Services
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('why-us')}
              className="min-h-[44px] cursor-pointer border-b border-[#C8A96A]/15 text-left text-sm font-medium tracking-[0.12em] text-[#FAF7F0] uppercase transition-colors hover:text-[#E3CC98]"
            >
              Why Invest With Avenue Star Realty
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookConsultation();
              }}
              className="mt-2 min-h-[44px] w-full cursor-pointer bg-[#C8A96A] px-5 py-3 text-center text-xs font-semibold tracking-[0.12em] text-[#07211A] uppercase transition-colors hover:bg-[#E3CC98]"
            >
              Book Private Consultation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
