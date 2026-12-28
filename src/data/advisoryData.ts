export const WHATSAPP_NUMBER = '919127655555';
export const DISPLAY_PHONE = '+91 91276-55555';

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
  formValue?: string;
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

export const ADVISORY_BUILDING = {
  src: '/src/assets/images/asr_tower_clean_1798465528858.jpg',
  alt: 'Avenue Star Realty modern commercial and luxury architectural building at twilight',
};

export const PRIME_MARKETS: PrimeMarket[] = [
  {
    id: 'bahadurgarh',
    city: 'Bahadurgarh (Featured)',
    formValue: 'Bahadurgarh (Sector 37, HL City)',
    corridor: 'Featured · HL City · Sector 37, Bahadurgarh',
    image: '/src/assets/images/market_bahadurgarh_harmony_1798465514454.jpg',
    imageAlt: 'Harmony Heights modern commercial retail and luxury serviced studio tower in Sector 37, Bahadurgarh',
    headline: 'Harmony Heights | HL City, Sector 37, Bahadurgarh',
    investmentThesis:
      'A landmark 3-side open commercial and luxury serviced studio destination on a 24-metre wide road with direct highway visibility—positioned opposite the upcoming Football Stadium and near the proposed 500-bed hospital.',
    metrics: [
      { label: 'Featured Project', value: 'Harmony Heights' },
      { label: 'Asset Mix', value: 'Shops & Studios' },
    ],
    highlights: [
      '3-Side Open · Highway Visibility · 24-Metre Wide Road',
      'Opposite Upcoming Football Stadium · Near Proposed 500-Bed Hospital',
      'Premium Shops & Luxury Serviced Studios',
    ],
    curatedResidences: [
      {
        name: 'Harmony Heights — High-Street Retail Shops',
        microLocation: 'HL City · Sector 37, Bahadurgarh',
        configuration: 'Ground & First Floor Premium Shops',
        indicativeTicket: 'On Private Request',
        highlight: '3-Side Open corner frontage, Highway Visibility & 24-Metre Wide Road access.',
      },
      {
        name: 'Harmony Heights — Luxury Serviced Studios',
        microLocation: 'HL City · Sector 37, Bahadurgarh',
        configuration: 'Furnished Executive Studio Suites',
        indicativeTicket: 'On Private Request',
        highlight: 'Strong rental appeal opposite the upcoming Football Stadium and near the proposed 500-bed hospital.',
      },
      {
        name: 'Sector 37 Anchor Commercial Spaces',
        microLocation: 'HL City Main Boulevard · Bahadurgarh',
        configuration: 'Showrooms & Medical / Office Suites',
        indicativeTicket: 'On Private Request',
        highlight: 'Strategic West-NCR gateway serving growing residential catchments in HL City.',
      },
    ],
  },
  {
    id: 'gurgaon',
    city: 'Gurgaon',
    corridor: 'Golf Course Road · DLF Phase V · Golf Course Ext.',
    image: '/src/assets/images/market_gurgaon_1797489929305.jpg',
    imageAlt: 'Ultra-luxury golf-course residential glass towers in Gurgaon at golden hour',
    headline: 'Trophy Golf-Front Sky Residences & Commercial Hubs',
    investmentThesis:
      'Strong corporate-tenant demand and constrained ultra-prime inventory along Golf Course Road and Southern Peripheral Road continue to drive resilient capital appreciation.',
    metrics: [
      { label: 'Typical Ticket', value: '₹6.5 Cr – ₹45 Cr+' },
      { label: '5-Yr Growth Focus', value: '12%–16% p.a.' },
    ],
    highlights: [
      'Private access to off-market DLF Golf-Course residences & trophy penthouses',
      'Pre-launch allocations along Golf Course Extension & prime NCR hubs',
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
        name: 'Grade-A Corporate & Retail Floorplate',
        microLocation: 'Cyber Corridor · NH-48',
        configuration: 'Pre-Leased & Retail Suites',
        indicativeTicket: '₹6.2 Cr – ₹14 Cr',
        highlight: 'Institutional tenant demand and steady long-term lease escalation.',
      },
    ],
  },
  {
    id: 'dwarka-expressway',
    city: 'Dwarka Expressway',
    corridor: 'Sector 113 · Diplomatic Enclave · NH-48 Corridor',
    image: '/src/assets/images/asr_tower_clean_1798465528858.jpg',
    imageAlt: 'Contemporary glass and limestone commercial and luxury tower in NCR at twilight',
    headline: 'High-Growth NCR Gateway & Mixed-Use Developments',
    investmentThesis:
      'Direct airport connectivity and expanding expressway infrastructure position Dwarka Expressway as one of NCR’s strongest corridors for both commercial retail and luxury residences.',
    metrics: [
      { label: 'Typical Ticket', value: '₹3.5 Cr – ₹18 Cr+' },
      { label: 'Connectivity', value: '15 Mins to IGI T3' },
    ],
    highlights: [
      'High-visibility retail boulevards & premium serviced commercial suites',
      'Luxury high-rise residences adjacent to upcoming Diplomatic Enclave II',
    ],
    curatedResidences: [
      {
        name: 'Global Corridor Penthouse Suite',
        microLocation: 'Dwarka Expressway · Sector 113',
        configuration: '4 Bed & Study · 4,100 sq. ft.',
        indicativeTicket: '₹6.2 Cr – ₹9.5 Cr',
        highlight: '15 mins to IGI Airport Terminal 3; high expat & corporate lease demand.',
      },
      {
        name: 'Boulevard High-Street Retail Plaza',
        microLocation: 'Sector 106–111 Belt',
        configuration: 'Anchor & Corner Retail Units',
        indicativeTicket: '₹3.5 Cr – ₹8.5 Cr',
        highlight: 'Direct expressway frontage serving dense luxury residential catchments.',
      },
      {
        name: 'Executive Studio & Office Suites',
        microLocation: 'Commercial Spine · NH-48 Link',
        configuration: 'Serviced Commercial Floors',
        indicativeTicket: '₹2.5 Cr – ₹6 Cr',
        highlight: 'Flexible floorplates tailored for boutique firms and frequent flyers.',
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
    subtitle: 'Commercial & Cross-Border Structuring',
    description:
      'Data-backed residential, high-street retail, and serviced studio allocations across Bahadurgarh & NCR engineered for steady rental cash flow and long-term appreciation.',
    deliverables: [
      'FEMA, NRE/NRO repatriation, and RERA escrow guidance',
      'Yield-vs-appreciation modeling across Bahadurgarh & NCR corridors',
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
      'Corporate / retail tenant sourcing & lease renewals',
      'Strategic exit planning and 54/54EC capital-gains reinvestment',
    ],
    idealFor: 'Multi-property owners & institutional families',
  },
];

export const WHY_ASR_PILLARS: AdvisoryPillar[] = [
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
      'Strict vetting of RERA registrations, occupancy certificates, escrow compliance, and encumbrance histories prior to token commitment.',
  },
  {
    index: '03',
    title: 'Cross-Corridor Intelligence',
    detail:
      'Comparative allocation perspective across Bahadurgarh, Gurgaon, Dwarka Expressway, and Faridabad so capital moves where risk-adjusted returns are strongest.',
  },
  {
    index: '04',
    title: 'Single-Point Discretion',
    detail:
      'Private viewings, confidential price discovery, and post-handover leasing handled directly by our advisory desk without broker handoffs.',
  },
];

export const CLIENT_ENDORSEMENTS: ClientEndorsement[] = [
  {
    quote:
      'Avenue Star Realty steered us away from an over-hyped pre-launch and secured a ready golf-facing floor on Golf Course Road below market comps. Within 18 months, both rental demand and valuation outperformed our target.',
    name: 'Vikramaditya & Meera Kapoor',
    role: 'Managing Partner, Private Equity · New Delhi',
    outcome: 'Acquired ₹19.5 Cr Gurgaon residence at 8% below asking',
  },
  {
    quote:
      'As an NRI investing into high-growth West NCR commercial spaces, coordinating diligence remotely felt daunting. Our advisory desk handled RERA verification, site briefings, and leasing strategy end-to-end.',
    name: 'Dr. Ananya Deshmukh',
    role: 'Principal Consultant · Singapore & NCR',
    outcome: 'HL City commercial & studio allocation targeting 7.4% net yield',
  },
];
