import { ArrowRight } from 'lucide-react';
import { ADVISORY_SERVICES } from '../data/advisoryData';

interface AdvisoryServicesProps {
  selectedService: string;
  onSelectService: (serviceTitle: string) => void;
}

export function AdvisoryServices({
  selectedService,
  onSelectService,
}: AdvisoryServicesProps) {
  return (
    <section
      id="advisory"
      className="border-y border-[#0E2921]/10 bg-[#F2ECE0] py-20 text-[#0E2921] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0E2921]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C6D32] uppercase">
              Private Client Practice
            </p>
            <h2
              className="mt-3 font-display font-semibold tracking-[-0.01em] text-[#07211A] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.1 }}
            >
              Advisory Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#0E2921]/78 sm:text-base">
            Structured acquisition, pre-launch allocation, and cross-border portfolio stewardship
            tailored for discerning homeowners and global investors.
          </p>
        </div>

        {/* 2x2 Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {ADVISORY_SERVICES.map((service) => {
            const isSelected = selectedService === service.title;
            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between border bg-[#FAF7F0] p-7 transition-colors duration-200 sm:p-9 ${
                  isSelected
                    ? 'border-[#8C6D32]'
                    : 'border-[#0E2921]/12 hover:border-[#8C6D32]/50'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#0E2921]/10 pb-4">
                    <span className="font-display text-2xl font-semibold text-[#8C6D32] tabular-nums">
                      {service.index}.
                    </span>
                    <span className="text-xs font-medium tracking-[0.1em] text-[#0E2921]/65 uppercase">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#07211A] sm:text-[1.75rem]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#0E2921]/82 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#0E2921]/10 pt-5 text-sm text-[#0E2921]/85">
                    {service.deliverables.map((item) => (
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

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0E2921]/10 pt-5">
                  <p className="text-xs text-[#0E2921]/68">
                    <span className="font-medium text-[#07211A]">Ideal for:</span>{' '}
                    {service.idealFor}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-[#07211A] uppercase transition-colors hover:text-[#8C6D32] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D32]"
                  >
                    <span>Discuss Mandate</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
