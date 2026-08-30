export type NavPage = 'home' | 'about' | 'services' | 'markets' | 'model' | 'sectors' | 'contact';

export interface OriginRegion {
  id: string;
  name: string;
  code: string;
  coordinates: [number, number]; // [x, y] in percentage or svg coords
  cities: string[];
  keyExportSectors: string[];
  sampleDealVolume: string;
  description: string;
}

export interface AfricanMarket {
  id: string;
  name: string;
  flag: string;
  capital: string;
  commercialHub: string;
  population: string;
  gdp: string;
  currency: string;
  keyPorts: string[];
  coordinates: [number, number]; // [x, y] in SVG canvas
  regulatoryBodies: string[];
  distributorNetworkCount: string;
  languages: string[];
  overview: string;
  prioritySectors: string[];
  status: 'Active Core' | 'Expanding Node';
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  timeline: string;
  kpis: string[];
  targetAudience: string;
  iconName: string;
}

export interface IndustrySector {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  growthRate: string;
  highDemandProducts: string[];
  targetAfricanMarkets: string[];
  keyRegulatoryChecklist: string[];
}

export interface TradeConnection {
  id: string;
  originContinent: string;
  originCity: string;
  destinationCountry: string;
  destinationCity: string;
  fromCoords: [number, number];
  toCoords: [number, number];
  sector: string;
  status: string;
  volume: string;
}

export interface ConsultationRequest {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  originCountry: string;
  originRegion: string;
  industrySector: string;
  annualRevenue: string;
  targetAfricanMarkets: string[];
  servicesRequired: string[];
  productSummary: string;
  estimatedLaunchTimeline: string;
  preferredConsultationDate: string;
}
