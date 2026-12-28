export const WHATSAPP_NUMBER = '919211995926';
export const DISPLAY_PHONE = '+91 92119 95926';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface CuratedResidence {
  name: string;
  microLocation: string;
  configuration: string;
  indicativeTicket: string;
  highlight: string;
}

export interface PrimeMarket {
  id: string;
  city: string;
  corridor: string;
  image: string;
  imageAlt: string;
  headline: string;
  investmentThesis: string;
  metrics: {
    label: string;
    value: string;
  }[];
  highlights: string[];
  curatedResidences: CuratedResidence[];
}

export interface AdvisoryService {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface AdvisoryPillar {
  index: string;
  title: string;
  detail: string;
}

export interface ClientEndorsement {
  quote: string;
  name: string;
  role: string;
  outcome: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_luxury_residence_1797489928671.jpg',
  alt: 'Ultra-luxury penthouse terrace and glass pavilion with warm champagne lighting at dusk',
};

export const RIYA_PORTRAIT = {
  src: '/assets/aistudio/632151988_17919865104255893_7336261659950631012_n_1f03c540.jpg',
  alt: 'Riya H Masih, Luxury Real Estate Consultant',
};

export const PRIME_MARKETS: PrimeMarket[] = [
  {
    id: 'gurgaon',
    city: 'Gurgaon',
    corridor: 'Golf Course Road · DLF Phase V · Dwarka Expressway',
    image: '/src/assets/images/market_gurgaon_1797489929305.jpg',
    imageAlt: 'Ultra-luxury golf-course residential glass towers in Gurgaon at golden hour',
    headline: 'Trophy Golf-Front Sky Residences & Ultra-Luxury Condos',
    investmentThesis:
      'Strong corporate-tenant demand and constrained ultra-prime inventory along Golf Course Road and Southern Peripheral Road continue to drive resilient capital appreciation.',
    metrics: [
      { label: 'Typical Ticket', value: '₹6.5 Cr – ₹45 Cr+' },
      { label: '5-Yr Growth Focus', value: '12%–16% p.a.' },
    ],
    highlights: [
      'Private access to off-market DLF Golf-Course residences & trophy penthouses',
      'Pre-launch allocations along Dwarka Expressway & Golf Course Extension',
    ],
    curatedResidences: [
      {
        name: 'Golf-Facing Private Sky Villa',
        microLocation: 'DLF Phase V · Golf Course Road',
        configuration: '4 & 5 Bed Residences · 6,200+ sq. ft.',
        indicativeTicket: '₹28 Cr – ₹42 Cr',
        highlight: 'Direct fairway views, private elevator lobby, bespoke concierge club.',
      },
      {
        name: 'Low-Density Botanical Estate Tower',
        microLocation: 'Golf Course Extension Road',
        configuration: '4 Bed Residences · 3,800 sq. ft.',
        indicativeTicket: '₹7.5 Cr – ₹12 Cr',
        highlight: 'Early-stage developer allocation with staged payment milestones.',
      },
      {
        name: 'Global Corridor Penthouse Suite',
        microLocation: 'Dwarka Expressway · Sector 113',
        configuration: '4 Bed & Study · 4,100 sq. ft.',
        indicativeTicket: '₹6.2 Cr – ₹9.5 Cr',
        highlight: '15 mins to IGI Airport Terminal 3; high expat lease demand.',
      },
    ],
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    corridor: 'Worli Sea Face · South Mumbai · Bandra West',
    image: '/src/assets/images/market_mumbai_1797489927772.jpg',
    imageAlt: 'Sea-facing luxury residential terrace in South Mumbai overlooking the Arabian Sea at dusk',
    headline: 'Sea-Facing Penthouses & Heritage Trove Addresses',
    investmentThesis:
      'Irreplaceable coastal frontage and newly commissioned coastal infrastructure create enduring wealth preservation and marquee rental yields for family offices.',
    metrics: [
      { label: 'Typical Ticket', value: '₹12 Cr – ₹95 Cr+' },
      { label: 'Liquidity Tier', value: 'Institutional Core' },
    ],
    highlights: [
      'Unobstructed Arabian Sea residences across Worli, Prabhadevi & Malabar Hill',
      'Boutique redevelopment & trophy duplex opportunities in Bandra-Pali Hill',
    ],
    curatedResidences: [
      {
        name: 'Arabian Sea Horizon Full-Floor Residence',
        microLocation: 'Worli Sea Face',
        configuration: '4 & 5 Bed Sea-View · 4,800 sq. ft.',
        indicativeTicket: '₹38 Cr – ₹65 Cr',
        highlight: '270-degree coastal panorama with direct Coastal Road connectivity.',
      },
      {
        name: 'Bandra Private Garden Duplex',
        microLocation: 'Pali Hill · Bandra West',
        configuration: '4 Bed Boutique Floor · 3,400 sq. ft.',
        indicativeTicket: '₹22 Cr – ₹31 Cr',
        highlight: 'Quiet tree-lined enclave; strong demand from senior executives & founders.',
      },
      {
        name: 'BKC Executive Sky Suites',
        microLocation: 'Bandra-Kurla Complex Corridor',
        configuration: '3 & 4 Bed Residences · 2,400 sq. ft.',
        indicativeTicket: '₹12.5 Cr – ₹18 Cr',
        highlight: 'Walk-to-headquarters corporate yield profile with ready OC options.',
      },
    ],
  },
  {
    id: 'dubai',
    city: 'Dubai',
    corridor: 'Palm Jumeirah · Downtown · Dubai Hills Estate',
    image: '/src/assets/images/market_dubai_1797489928740.jpg',
    imageAlt: 'Contemporary waterfront luxury villa in Dubai with infinity pool overlooking the skyline at sunset',
    headline: 'Tax-Free Waterfront Villas & Golden Visa Assets',
    investmentThesis:
      'Zero personal income or capital gains tax paired with USD-pegged AED stability and 6%–8% net rental yields make Dubai essential for global Indian portfolios.',
    metrics: [
      { label: 'Net Rental Yield', value: '6.2% – 8.4%' },
      { label: 'Entry Horizon', value: 'AED 2.5M – 35M+' },
    ],
    highlights: [
      '10-Year UAE Golden Visa structuring for qualifying residential acquisitions',
      'Prime off-plan developer releases & ready waterfront residences',
    ],
    curatedResidences: [
      {
        name: 'Signature Beachfront Lagoon Villa',
        microLocation: 'Palm Jumeirah Fronds',
        configuration: '5 & 6 Bed Waterfront · 8,500 sq. ft.',
        indicativeTicket: 'AED 22M – AED 38M',
        highlight: 'Private beach frontage, turnkey furnishing, ultra-high seasonal yield.',
      },
      {
        name: 'Burj View Branded Sky Residence',
        microLocation: 'Downtown Dubai',
        configuration: '3 Bed Serviced Luxury · 2,600 sq. ft.',
        indicativeTicket: 'AED 6.5M – AED 11M',
        highlight: 'Hotel-managed hospitality services and seamless NRI repatriation.',
      },
      {
        name: 'Golf-Course Family Mansion Plot & Villa',
        microLocation: 'Dubai Hills Estate',
        configuration: '5 Bed Fairway Villa · 6,400 sq. ft.',
        indicativeTicket: 'AED 11M – AED 17M',
        highlight: 'Golden Visa eligible; strong family end-user resale depth.',
      },
    ],
  },
  {
    id: 'faridabad',
    city: 'Faridabad',
    corridor: 'Surajkund · Greenfields · Greater Faridabad',
    image: '/src/assets/images/market_faridabad_1797489929151.jpg',
    imageAlt: 'Bespoke modern limestone and glass estate surrounded by landscaped emerald gardens in Faridabad',
    headline: 'Green-Belt Independent Estates & Value-Growth Floors',
    investmentThesis:
      'Immediate proximity to South Delhi via Surajkund and rapid Delhi-Mumbai Expressway connectivity offer generous plot footprints at compelling entry valuations.',
    metrics: [
      { label: 'Typical Ticket', value: '₹2.8 Cr – ₹18 Cr' },
      { label: 'Value Advantage', value: 'South NCR Gateway' },
    ],
    highlights: [
      'Low-density independent kothis & Aravalli-fringe boutique estates near Surajkund',
      'High-appreciation plotted & luxury builder-floor corridors in Greater Faridabad',
    ],
    curatedResidences: [
      {
        name: 'Aravalli Greens Custom Estate',
        microLocation: 'Surajkund Road Enclave',
        configuration: '500–1,000 sq. yd. Independent Villa',
        indicativeTicket: '₹9.5 Cr – ₹18 Cr',
        highlight: '20 minutes from Greater Kailash & Nehru Place with serene green cover.',
      },
      {
        name: 'Luxury Independent Builder Floor',
        microLocation: 'Sector 15 & Greenfields Colony',
        configuration: '4 Bed Stilt + Lift · 3,200 sq. ft.',
        indicativeTicket: '₹3.2 Cr – ₹5.8 Cr',
        highlight: 'Newly built turnkey floors with private terrace rights & Vastu layout.',
      },
      {
        name: 'Gated Township Garden Villa',
        microLocation: 'Greater Faridabad (Neharpar)',
        configuration: '4 Bed Duplex Villa · 3,600 sq. ft.',
        indicativeTicket: '₹2.8 Cr – ₹4.6 Cr',
        highlight: 'Direct expressway access with strong multi-year infrastructure upside.',
      },
    ],
  },
];

export const ADVISORY_SERVICES: AdvisoryService[] = [
  {
    index: '01',
    id: 'luxury-residential',
    title: 'Luxury Residential Buying',
    subtitle: 'Private Mandates & Primary Homes',
    description:
      'Bespoke acquisition of penthouses, golf-course condominiums, and independent estates tailored to your family’s privacy, architectural taste, and school/club proximity.',
    deliverables: [
      'Curated shortlists including quiet off-market seller mandates',
      'Independent structural, Vastu, and legal title diligence',
      'Discreet negotiation and end-to-end registration coordination',
    ],
    idealFor: 'End-user families & business principals',
  },
  {
    index: '02',
    id: 'nri-investments',
    title: 'High-Yield NRI & Smart Investments',
    subtitle: 'Cross-Border Wealth Structuring',
    description:
      'Data-backed residential and commercial-grade allocations across India and Dubai engineered for currency diversification, steady rental cash flow, and Golden Visa eligibility.',
    deliverables: [
      'FEMA, NRE/NRO repatriation, and DLD escrow guidance',
      'Yield-vs-appreciation modeling across NCR, Mumbai & Dubai',
      'Remote virtual inspections, PoA execution, and banking liaison',
    ],
    idealFor: 'NRIs, global founders & family offices',
  },
  {
    index: '03',
    id: 'pre-launch-deals',
    title: 'Pre-Launch & Builder Deals',
    subtitle: 'Priority Inventory & Anchor Pricing',
    description:
      'Early-allocation access to marquee Grade-A developer launches prior to public price revisions, securing preferred floor stacks, views, and flexible payment schedules.',
    deliverables: [
      'Priority unit selection at Day-Zero anchor pricing',
      'Developer financial health, RERA escrow & delivery audit',
      'Structured exit-timing benchmarks ahead of possession',
    ],
    idealFor: 'Growth-oriented investors & portfolio upgraders',
  },
  {
    index: '04',
    id: 'portfolio-management',
    title: 'Portfolio Management',
    subtitle: 'Asset Stewardship & Exit Execution',
    description:
      'Ongoing lifecycle management for multi-city real estate holdings—from corporate leasing and tenant curation to timely capital rotation into higher-performing micro-markets.',
    deliverables: [
      'Annual mark-to-market valuation & rental yield reviews',
      'Corporate / diplomatic tenant sourcing & lease renewals',
      'Strategic exit planning and 54/54EC capital-gains reinvestment',
    ],
    idealFor: 'Multi-property owners & institutional families',
  },
];

export const WHY_RIYA_PILLARS: AdvisoryPillar[] = [
  {
    index: '01',
    title: 'Developer-Agnostic Counsel',
    detail:
      'Every recommendation is driven by micro-market fundamentals, floor-plan efficiency, and resale liquidity—never developer commission tiers.',
  },
  {
    index: '02',
    title: 'Regulatory & Title Rigor',
    detail:
      'Strict vetting of RERA registrations, occupancy certificates, DLD escrow compliance, and encumbrance histories prior to token commitment.',
  },
  {
    index: '03',
    title: 'Cross-Corridor Intelligence',
    detail:
      'Comparative allocation perspective across Gurgaon, Mumbai, Dubai, and Faridabad so capital moves where risk-adjusted returns are strongest.',
  },
  {
    index: '04',
    title: 'Single-Point Discretion',
    detail:
      'Private viewings, confidential price discovery, and post-handover leasing handled directly by Riya’s advisory desk without broker handoffs.',
  },
];

export const CLIENT_ENDORSEMENTS: ClientEndorsement[] = [
  {
    quote:
      'Riya steered us away from an over-hyped pre-launch and secured a ready golf-facing floor on Golf Course Road below market comps. Within 18 months, both rental demand and valuation outperformed our target.',
    name: 'Vikramaditya & Meera Kapoor',
    role: 'Managing Partner, Private Equity · New Delhi',
    outcome: 'Acquired ₹19.5 Cr Gurgaon residence at 8% below asking',
  },
  {
    quote:
      'As an NRI based in Singapore, coordinating a Worli acquisition alongside a Dubai Golden Visa villa felt daunting. Riya’s desk handled RERA verification, DLD escrow, and leasing end-to-end.',
    name: 'Dr. Ananya Deshmukh',
    role: 'Principal Consultant · Singapore & Mumbai',
    outcome: 'Dual-market portfolio generating 7.1% blended net yield',
  },
];
