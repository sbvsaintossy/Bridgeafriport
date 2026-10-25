export interface InstitutionalMetric {
  label: string;
  value: string;
  subtext: string;
}

export interface ProtectionStep {
  step: string;
  title: string;
  description: string;
}

export const INSTITUTIONAL_METRICS: InstitutionalMetric[] = [
  {
    label: 'Business Experience',
    value: 'Since 2004',
    subtext: 'Years of hands-on trading and distribution experience across West Africa'
  },
  {
    label: 'Verified Shortlist',
    value: '3–5',
    subtext: 'Distributors on every shortlist, each visited in person'
  },
  {
    label: 'Country Coverage',
    value: '5 Countries',
    subtext: 'Nigeria, Ghana, Côte d’Ivoire, Togo, Benin'
  },
  {
    label: 'Time to Shortlist',
    value: '8–10 Weeks',
    subtext: 'From signed agreement to your verified distributor shortlist'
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
    title: 'In-Market Presence',
    description: 'Offices in Lagos and Lomé, with teams in Accra, Abidjan and Cotonou. Our people know the local markets, the traders, and the tricks to watch for.'
  },
  {
    number: '04',
    title: 'No Shortcuts',
    description: 'We do not pay bribes or use informal routes. Every distributor check and every introduction is documented.'
  }
];

export const PROTECTION_STEPS: ProtectionStep[] = [
  {
    step: '01',
    title: 'Study Your Market',
    description: 'We study the market for your product in one country: prices, competing brands, and who really moves the volume.'
  },
  {
    step: '02',
    title: 'Visit Every Distributor',
    description: 'We find distributors and visit their offices and warehouses in person, more than once.'
  },
  {
    step: '03',
    title: 'Check Ownership & Capacity',
    description: 'We check who owns the property and whether the distributor can actually pay for your goods.'
  },
  {
    step: '04',
    title: 'Shortlist & Introduce',
    description: 'You receive a shortlist of 3–5 verified distributors, and we introduce you to them.'
  }
];

export const VERIFICATION_STORY =
  'A foreign manufacturer once extended over USD 1 million in credit to a West African distributor. The "warehouse" he showed them belonged to someone else. Nobody had checked. That is the risk we remove.';

export const ADVISORY_LEADERSHIP = [
  {
    name: 'Herbert Okoye',
    role: 'Founder & Chief Executive Officer',
    location: 'Lomé',
    bio: 'In business across West Africa since 2004. Personally oversees every distributor verification before an introduction is made.',
    tags: ['Distributor Vetting', 'West African Trade', 'Market Entry']
  },
  {
    name: 'Daniel',
    role: 'Head of Business Development & Partnerships',
    location: 'Lomé',
    bio: 'First point of contact for manufacturers and partner organisations.',
    tags: ['Manufacturer Relations', 'Partnerships']
  },
  {
    name: 'Field Verification Team',
    role: 'Lagos, Lomé, Accra, Abidjan, Cotonou',
    location: 'Nigeria, Togo, Ghana, Côte d’Ivoire, Benin',
    bio: 'Visits each distributor’s office and warehouse in person, more than once, and checks who owns them.',
    tags: ['Gift', 'Precious', 'Haiku', 'Kofi', 'Ace', 'Donaire', 'Anthony', 'Selena', 'Shoma']
  }
];
