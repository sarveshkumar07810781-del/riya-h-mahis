import { useEffect, useState, type MouseEvent } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import {
  ADVISORY_SERVICES,
  buildWhatsAppUrl,
  CLIENT_ENDORSEMENTS,
  DISPLAY_PHONE,
  PRIME_MARKETS,
  ADVISORY_BUILDING,
  WHY_ASR_PILLARS,
} from '../data/advisoryData';
import { ResilientImage } from './ResilientImage';

interface WhyInvestAndConsultProps {
  selectedMarket: string;
  selectedService: string;
  onMarketChange: (market: string) => void;
  onServiceChange: (service: string) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

const BUDGET_OPTIONS = [
  '₹3 Cr – ₹7 Cr',
  '₹7 Cr – ₹15 Cr',
  '₹15 Cr – ₹35 Cr',
  '₹35 Cr+ / AED 5M+',
];

export function WhyInvestAndConsult({
  selectedMarket,
  selectedService,
  onMarketChange,
  onServiceChange,
}: WhyInvestAndConsultProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [market, setMarket] = useState(selectedMarket);
  const [service, setService] = useState(selectedService);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setMarket(selectedMarket);
  }, [selectedMarket]);

  useEffect(() => {
    setService(selectedService);
  }, [selectedService]);

  const validateFields = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number (7–15 digits).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    return nextErrors;
  };

  const buildInquiryMessage = () => {
    const lines = [
      'Hello Avenue Star Realty, I would like to book a Private Real Estate Consultation.',
      '',
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Target Market: ${market}`,
      `Advisory Focus: ${service}`,
      `Indicative Allocation: ${budget}`,
      notes.trim() ? `Brief: ${notes.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const currentErrors = validateFields();
  const isFormValid = Object.keys(currentErrors).length === 0;
  const whatsappUrl = buildWhatsAppUrl(buildInquiryMessage());

  const handleBookViaWhatsApp = (event: MouseEvent<HTMLAnchorElement>) => {
    const validation = validateFields();
    if (Object.keys(validation).length > 0) {
      event.preventDefault();
      setErrors(validation);
      return;
    }
    setErrors({});
    setIsSubmitted(true);
  };

  return (
    <section
      id="why-us"
      className="bg-[#07211A] py-20 text-[#FAF7F0] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Why Invest With Avenue Star Realty + Quantitative Endorsements */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#E3CC98] uppercase">
              Advisory Distinction
            </p>
            <h2
              className="mt-3 font-display font-semibold tracking-[-0.01em] text-[#FAF7F0] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', lineHeight: 1.1 }}
            >
              Why Invest With Avenue Star Realty
            </h2>

            {/* Editorial Advisor Lockup */}
            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 border border-[#C8A96A]/25 bg-[#0B2B22] p-5 sm:grid-cols-12 sm:p-6">
              <div className="sm:col-span-5">
                <div className="aspect-[3/4] h-full w-full overflow-hidden border border-[#C8A96A]/30 bg-[#07211A]">
                  <ResilientImage
                    src={ADVISORY_BUILDING.src}
                    alt={ADVISORY_BUILDING.alt}
                    fallbackTitle="Avenue Star Realty"
                    fallbackSubtitle="Building Tomorrow, Today"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="flex flex-col justify-center sm:col-span-7">
                <p className="font-display text-2xl font-semibold text-[#FAF7F0]">
                  Avenue Star Realty — Building Tomorrow, Today
                </p>
                <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[#C8A96A] uppercase">
                  Commercial &amp; Luxury Real Estate Advisory
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#FAF7F0]/82">
                  Real estate acquisitions at the commercial and luxury tier demand more than
                  property tours. Every mandate at our advisory desk begins with micro-market price
                  benchmarking, legal title scrutiny, and clear exit liquidity planning.
                </p>
              </div>
            </div>

            {/* 4 Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_ASR_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="border border-[#C8A96A]/20 bg-[#0B2B22]/70 p-5"
                >
                  <p className="font-display text-lg font-semibold text-[#E3CC98] tabular-nums">
                    {pillar.index}. {pillar.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF7F0]/78">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Attributable Client Outcomes */}
            <div className="mt-10 border-t border-[#C8A96A]/20 pt-8">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#C8A96A] uppercase">
                Client Mandates &amp; Outcomes
              </p>
              <div className="mt-5 space-y-5">
                {CLIENT_ENDORSEMENTS.map((item) => (
                  <blockquote
                    key={item.name}
                    className="border border-[#C8A96A]/20 bg-[#0B2B22] p-5"
                  >
                    <p className="text-sm leading-relaxed text-[#FAF7F0]/88 italic">
                      “{item.quote}”
                    </p>
                    <footer className="mt-4 flex flex-col justify-between gap-3 border-t border-[#C8A96A]/15 pt-3 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-sm font-semibold text-[#FAF7F0]">{item.name}</p>
                        <p className="text-xs text-[#FAF7F0]/65">{item.role}</p>
                      </div>
                      <p className="text-xs font-medium text-[#E3CC98] sm:text-right">
                        {item.outcome}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Private Consultation Booking Form */}
          <div id="consultation" className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="border border-[#C8A96A]/45 bg-[#FAF7F0] p-6 text-[#0E2921] sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6D32] uppercase">
                Direct Advisory Desk
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#07211A] sm:text-4xl">
                Book Private Consultation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0E2921]/78">
                Share your mandate below to initiate a confidential one-on-one session directly
                with our advisory desk on WhatsApp ({DISPLAY_PHONE}).
              </p>

              {isSubmitted ? (
                <div className="mt-8 border border-[#168A4A]/35 bg-[#F2ECE0] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#168A4A]"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-2xl font-semibold text-[#07211A]">
                        Consultation Brief Ready
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#0E2921]/82">
                        Your inquiry for <strong className="font-semibold">{market}</strong> ({service}) has been formatted for WhatsApp. If WhatsApp did not open automatically, click below to send directly.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-[#0E2921]/12 py-4 text-xs sm:grid-cols-2">
                    <div>
                      <dt className="text-[#0E2921]/60 uppercase">Client Name</dt>
                      <dd className="mt-0.5 font-semibold text-[#07211A]">{fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-[#0E2921]/60 uppercase">Contact Number</dt>
                      <dd className="mt-0.5 font-semibold text-[#07211A] tabular-nums">{phone}</dd>
                    </div>
                    <div>
                      <dt className="text-[#0E2921]/60 uppercase">Target Market</dt>
                      <dd className="mt-0.5 font-semibold text-[#07211A]">{market}</dd>
                    </div>
                    <div>
                      <dt className="text-[#0E2921]/60 uppercase">Indicative Allocation</dt>
                      <dd className="mt-0.5 font-semibold text-[#07211A]">{budget}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#168A4A] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#12733D]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp Chat</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="min-h-[46px] cursor-pointer border border-[#07211A]/25 px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#07211A] uppercase transition-colors hover:bg-[#07211A] hover:text-[#FAF7F0]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form className="mt-7 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Aarav Mehta"
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] placeholder:text-[#0E2921]/40 focus:border-[#8C6D32] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] tabular-nums placeholder:text-[#0E2921]/40 focus:border-[#8C6D32] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] placeholder:text-[#0E2921]/40 focus:border-[#8C6D32] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991B1B]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-market"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        Target Market
                      </label>
                      <select
                        id="consult-market"
                        value={market}
                        onChange={(e) => {
                          setMarket(e.target.value);
                          onMarketChange(e.target.value);
                        }}
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] focus:border-[#8C6D32] focus:outline-none"
                      >
                        {PRIME_MARKETS.map((m) => {
                          const optionValue = m.formValue ?? m.city;
                          return (
                            <option key={m.id} value={optionValue}>
                              {optionValue}
                            </option>
                          );
                        })}
                        <option value="Multi-City Portfolio">Multi-City Portfolio</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-service"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        Advisory Focus
                      </label>
                      <select
                        id="consult-service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          onServiceChange(e.target.value);
                        }}
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] focus:border-[#8C6D32] focus:outline-none"
                      >
                        {ADVISORY_SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-budget"
                        className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                      >
                        Indicative Budget
                      </label>
                      <select
                        id="consult-budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="mt-2 min-h-[44px] w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] focus:border-[#8C6D32] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block text-xs font-semibold tracking-[0.1em] text-[#07211A] uppercase"
                    >
                      Property Preferences or Timeline
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., 4 BHK golf-facing residence, ready-to-move or pre-launch allocation within Q2..."
                      className="mt-2 w-full border border-[#0E2921]/25 bg-white px-3.5 py-2.5 text-sm text-[#07211A] placeholder:text-[#0E2921]/40 focus:border-[#8C6D32] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <a
                      href={isFormValid ? whatsappUrl : '#consultation'}
                      target={isFormValid ? '_blank' : undefined}
                      rel={isFormValid ? 'noopener noreferrer' : undefined}
                      onClick={handleBookViaWhatsApp}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#168A4A] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-200 hover:bg-[#12733D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07211A]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Request Private Callback</span>
                    </a>
                    <p className="mt-3 text-center text-xs text-[#0E2921]/65">
                      Direct advisory line: {DISPLAY_PHONE} · Strictly confidential
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
