import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, PrimeMarket } from '../data/advisoryData';
import { ResilientImage } from './ResilientImage';

interface MarketDossierModalProps {
  market: PrimeMarket | null;
  onClose: () => void;
  onConsultForMarket: (city: string) => void;
}

export function MarketDossierModal({
  market,
  onClose,
  onConsultForMarket,
}: MarketDossierModalProps) {
  useEffect(() => {
    if (!market) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [market, onClose]);

  if (!market) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Avenue Star Realty, I would like to explore curated properties in ${market.city}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07211A]/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="market-dossier-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#C8A96A]/40 bg-[#FAF7F0] text-[#0E2921] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0E2921]/12 bg-[#FAF7F0]/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6D32] uppercase">
              {market.corridor}
            </p>
            <h3
              id="market-dossier-title"
              className="mt-0.5 font-display text-2xl font-semibold text-[#07211A] sm:text-3xl"
            >
              {market.city} Property Portfolio
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close property dossier"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#0E2921]/20 text-[#07211A] transition-colors hover:bg-[#07211A] hover:text-[#FAF7F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Image */}
        <div className="aspect-[16/9] max-h-64 w-full overflow-hidden bg-[#07211A]">
          <ResilientImage
            src={market.image}
            alt={market.imageAlt}
            fallbackTitle={market.city}
            fallbackSubtitle={market.corridor}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-sm leading-relaxed text-[#0E2921]/85 sm:text-base">
            {market.investmentThesis}
          </p>

          {/* Curated Residences List */}
          <div className="mt-7">
            <h4 className="text-xs font-semibold tracking-[0.16em] text-[#8C6D32] uppercase">
              Representative Private Mandates
            </h4>
            <div className="mt-4 divide-y divide-[#0E2921]/12 border-y border-[#0E2921]/12">
              {market.curatedResidences.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-start"
                >
                  <div>
                    <p className="font-display text-xl font-semibold text-[#07211A]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#8C6D32]">
                      {item.microLocation} · {item.configuration}
                    </p>
                    <p className="mt-1.5 text-sm text-[#0E2921]/80">{item.highlight}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-[#07211A] tabular-nums sm:text-right">
                    {item.indicativeTicket}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onConsultForMarket(market.formValue ?? market.city)}
              className="min-h-[44px] flex-1 cursor-pointer bg-[#07211A] px-6 py-3 text-center text-xs font-semibold tracking-[0.14em] text-[#FAF7F0] uppercase transition-colors hover:bg-[#11382C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D32]"
            >
              Book Consultation for {market.city}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#168A4A] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#12733D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168A4A]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Inquire via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
