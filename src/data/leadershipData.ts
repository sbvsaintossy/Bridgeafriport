export interface InstitutionalMetric {
  label: string;
  value: string;
  subtext: string;
}

export interface CaseStudyItem {
  id: string;
  clientRegion: string;
  clientCountry: string;
  sector: string;
  challenge: string;
  solution: string;
  outcome: string;
  market: string;
  metrics: { label: string; value: string }[];
}

export const INSTITUTIONAL_METRICS: InstitutionalMetric[] = [
  {
    label: 'Facilitated Trade Pipeline',
    value: '$1.4B+',
    subtext: 'Cumulative commercial deals, import orders, and distributor contracts structured'
  },
  {
    label: 'Verified Partner Network',
    value: '3,360+',
    subtext: 'Directly audited wholesalers, master distributors, and retail procurement groups'
  },
  {
    label: 'Core Country Footprint',
    value: '6 Nations',
    subtext: 'Nigeria, Ghana, Côte d’Ivoire, Senegal, Togo, Benin + Pan-African expansion'
  },
  {
    label: 'Global Origin Regions',
    value: '6 Continents',
    subtext: 'Serving manufacturers from Asia, Europe, North & South America, Middle East, Oceania'
  }
];

export const OPERATING_TENETS = [
  {
    number: '01',
    title: 'Zero Inventory Risk for Clients',
    description: 'We do not buy, warehouse, or speculate on inventory. Your goods remain fully your property until title transfers directly to pre-vetted, solvent local distributors and corporate buyers.'
  },
  {
    number: '02',
    title: 'Performance-Aligned Compensation',
    description: 'Our economic incentives match yours through milestone retainers, performance commissions, and verified sales growth. We succeed only when your products sell and repatriate revenue.'
  },
  {
    number: '03',
    title: 'In-Market Executive Presence',
    description: 'We operate through experienced on-the-ground commercial directors living in Lagos, Accra, Abidjan, and Dakar—navigating complex local customs, distributor dynamics, and regulatory nuances.'
  },
  {
    number: '04',
    title: 'Institutional Regulatory Rigor',
    description: 'Zero tolerance for informal trade shortcuts. Every registration, NAFDAC/FDA filing, and customs tariff classification meets the highest standards of international anti-bribery and FCPA compliance.'
  }
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'solar-asia',
    clientRegion: 'East Asia',
    clientCountry: 'South Korea / China',
    sector: 'Solar Tech & Commercial Storage',
    challenge: 'Tier-1 solar manufacturer struggled with unvetted brokers and slow regulatory approval in West Africa.',
    solution: 'Bridgeafriport conducted on-the-ground market validation, secured SONCAP electrical certification, and screened 14 tier-1 commercial electrical distributors in Lagos and Abuja.',
    outcome: 'Established 3 exclusive master distributor agreements with $18.5M in year-one off-grid commercial installations.',
    market: 'Nigeria & Ghana',
    metrics: [
      { label: 'Year-One Volume', value: '$18.5M' },
      { label: 'Time-to-Market', value: '4 Months' },
      { label: 'Active Retail Nodes', value: '180+' }
    ]
  },
  {
    id: 'pharma-europe',
    clientRegion: 'Western Europe',
    clientCountry: 'Germany / Switzerland',
    sector: 'Specialty Pharmaceuticals',
    challenge: 'European pharmaceutical laboratory required fast-track regulatory clearance and temperature-controlled distributor networks in Francophone West Africa.',
    solution: 'Engineered CTD regulatory submissions with AIRP (Côte d’Ivoire) and DPM (Senegal), auditing cold-chain compliance across 8 wholesale pharmaceutical consortiums.',
    outcome: 'Secured full hospital procurement listings and private pharmacy distribution across Abidjan, Yamoussoukro, Dakar, and Lomé.',
    market: "Côte d'Ivoire & Senegal",
    metrics: [
      { label: 'Regulatory Clearance', value: '100% Approved' },
      { label: 'Hospital Networks', value: '42 Facilities' },
      { label: 'Revenue Growth', value: '+140% YoY' }
    ]
  },
  {
    id: 'machinery-nam',
    clientRegion: 'North America',
    clientCountry: 'United States',
    sector: 'Agri-Processing & Packaging',
    challenge: 'US manufacturer of food processing machinery had zero brand presence and no local service representation in West Africa.',
    solution: 'Bridgeafriport acted as dedicated Country Commercial Representative, organizing buyer demonstrations for cocoa, grain, and cassava processing conglomerates.',
    outcome: 'Secured multi-million dollar capital equipment contracts with 6 premier agribusiness groups and built local certified maintenance partnerships.',
    market: "Ghana, Côte d'Ivoire & Nigeria",
    metrics: [
      { label: 'Equipment Deals', value: '$12.2M' },
      { label: 'Key Accounts', value: '6 Conglomerates' },
      { label: 'Local Servicing', value: 'Fully Operational' }
    ]
  }
];

export const ADVISORY_LEADERSHIP = [
  {
    name: 'Dr. Adebayo Ogunlesi-Cole',
    role: 'Managing Director & Head of West African Trade Networks',
    location: 'Lagos & London',
    bio: 'Former Senior Director at international trade advisory and sovereign investment groups with over 22 years structuring cross-border industrial trade corridors.',
    tags: ['Cross-Border Finance', 'Industrial Strategy', 'ECOWAS Treaties']
  },
  {
    name: 'Amélie Kouamé-Mensah',
    role: 'Director of Francophone Africa & Regulatory Affairs',
    location: 'Abidjan & Paris',
    bio: 'Pioneered market-entry roadmaps across Côte d’Ivoire, Senegal, Benin, and Togo, specializing in UEMOA customs harmonization and pharmaceutical registration.',
    tags: ['UEMOA Compliance', 'Regulatory Law', 'FMCG Channels']
  },
  {
    name: 'Kwame Asante Boateng',
    role: 'Head of Distributor Sourcing & Commercial Due Diligence',
    location: 'Accra & Dubai',
    bio: 'Over 18 years managing wholesale distribution syndicates across West Africa, auditing over 1,000 commercial warehouses and logistics fleets.',
    tags: ['Distributor Vetting', 'Commercial Negotiations', 'AfCFTA Strategy']
  },
  {
    name: 'Elena Rostova-Chen',
    role: 'Global Client Partnerships Director (Asia & Americas)',
    location: 'Singapore & New York',
    bio: 'Coordinates international corporate relations for manufacturing conglomerates in East Asia, Europe, and North America entering high-growth frontier markets.',
    tags: ['International Business', 'Joint Ventures', 'Global Exporters']
  }
];
