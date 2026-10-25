import { OriginRegion, AfricanMarket, TradeConnection } from '../types';

export const ORIGIN_REGIONS: OriginRegion[] = [
  {
    id: 'asia',
    name: 'Asia',
    code: 'ASI',
    coordinates: [780, 290], // relative SVG coordinate system (1000x500 map)
    cities: ['Shanghai', 'Shenzhen', 'Tokyo', 'Seoul', 'Singapore', 'Mumbai', 'Bangkok'],
    keyExportSectors: ['Consumer Electronics', 'Industrial Machinery', 'Solar Tech & Storage', 'Automotive Parts', 'FMCG'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Direct trade facilitation for East, South, and Southeast Asian manufacturing powerhouses and technology leaders seeking West & Central African markets.'
  },
  {
    id: 'europe',
    name: 'Europe',
    code: 'EUR',
    coordinates: [500, 190],
    cities: ['Frankfurt', 'London', 'Paris', 'Rotterdam', 'Milan', 'Madrid', 'Stockholm'],
    keyExportSectors: ['Pharmaceuticals', 'Premium Packaged Foods', 'Heavy Engineering', 'Agricultural Machinery', 'Cosmetics'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Positioning European engineering, healthcare, and luxury consumer brands across emerging high-growth urban African consumer segments.'
  },
  {
    id: 'north_america',
    name: 'North America',
    code: 'NAM',
    coordinates: [220, 220],
    cities: ['New York', 'Chicago', 'Houston', 'Toronto', 'Los Angeles', 'Atlanta'],
    keyExportSectors: ['Fintech & Enterprise Software', 'Medical Devices', 'Specialty Chemicals', 'Agri-Tech', 'Renewable Infrastructure'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Enabling American and Canadian innovators to navigate African regulatory standards, identify vetted distributors, and secure institutional procurement.'
  },
  {
    id: 'south_america',
    name: 'South America',
    code: 'SAM',
    coordinates: [310, 390],
    cities: ['São Paulo', 'Buenos Aires', 'Bogotá', 'Santiago', 'Lima'],
    keyExportSectors: ['Food & Beverage Processing', 'Poultry & Beef Supply', 'Textiles', 'Biofuels', 'Mining Equipment'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Bridging South American agricultural producers and industrial suppliers with high-demand West African distribution channels.'
  },
  {
    id: 'middle_east',
    name: 'Middle East',
    code: 'MEA',
    coordinates: [590, 260],
    cities: ['Dubai', 'Abu Dhabi', 'Riyadh', 'Doha', 'Muscat', 'Kuwait City'],
    keyExportSectors: ['Petrochemical Derivatives', 'Building Materials', 'FMCG Re-export', 'Logistics Tech', 'Packaging Solutions'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Leveraging Gulf trading capital and manufacturing clusters to establish immediate wholesale distributor relationships across ECOWAS hubs.'
  },
  {
    id: 'oceania',
    name: 'Oceania',
    code: 'OCE',
    coordinates: [880, 420],
    cities: ['Sydney', 'Melbourne', 'Brisbane', 'Auckland', 'Perth'],
    keyExportSectors: ['Mining Technology', 'Agri-Science', 'Dairy & Specialty Nutrition', 'Water Purification', 'Cold-chain Tech'],
    sampleDealVolume: 'Key Origin Region',
    description: 'Facilitating market entry for Australian and New Zealand agricultural technology, mining innovation, and premium nutrition brands.'
  }
];

export const AFRICAN_MARKETS: AfricanMarket[] = [
  {
    id: 'nigeria',
    name: 'Nigeria',
    flag: '🇳🇬',
    capital: 'Abuja',
    commercialHub: 'Lagos',
    population: '240+ Million',
    gdp: '$387 Billion (IMF 2026 projection)',
    currency: 'Nigerian Naira (NGN)',
    keyPorts: ['Apapa Port (Lagos)', 'Tin Can Island (Lagos)', 'Lekki Deep Sea Port', 'Onne Port'],
    coordinates: [480, 315],
    regulatoryBodies: ['NAFDAC (Food & Drugs)', 'SONCAP (Standards)', 'Customs NCS', 'CAC'],
    distributorNetworkCount: 'Verified on request',
    languages: ['English (Official)', 'Hausa', 'Yoruba', 'Igbo'],
    overview: "Africa's most populous nation and largest consumer economy. Lagos serves as the commercial epicenter for West Africa with unprecedented demand for consumer packaged goods, industrial components, electronics, and pharmaceuticals.",
    prioritySectors: ['Consumer Packaged Goods', 'Pharmaceuticals', 'Electronics & Power Solutions', 'Building Materials', 'Industrial Tools'],
    status: 'Active Core'
  },
  {
    id: 'ghana',
    name: 'Ghana',
    flag: '🇬🇭',
    capital: 'Accra',
    commercialHub: 'Accra / Tema / Kumasi',
    population: '35+ Million',
    gdp: '$129 Billion (IMF 2026 projection)',
    currency: 'Ghanaian Cedi (GHS)',
    keyPorts: ['Tema Port', 'Takoradi Port'],
    coordinates: [450, 320],
    regulatoryBodies: ['FDA Ghana', 'Ghana Standards Authority (GSA)', 'GRA Customs'],
    distributorNetworkCount: 'Verified on request',
    languages: ['English (Official)', 'Twi', 'Ga', 'Fante'],
    overview: 'The golden gateway to West Africa with high institutional stability, modern port logistics in Tema, and the headquarters of the African Continental Free Trade Area (AfCFTA) Secretariat.',
    prioritySectors: ['Food & Beverages', 'Solar & Clean Energy', 'Agri-processing Machinery', 'Cosmetics & Personal Care', 'Automotive Aftermarket'],
    status: 'Active Core'
  },
  {
    id: 'cote_divoire',
    name: "Côte d'Ivoire",
    flag: '🇨🇮',
    capital: 'Yamoussoukro',
    commercialHub: 'Abidjan',
    population: '33+ Million',
    gdp: '$110 Billion (IMF 2026 projection)',
    currency: 'West African CFA Franc (XOF)',
    keyPorts: ['Autonomous Port of Abidjan (PAA)', 'Port of San-Pédro'],
    coordinates: [430, 325],
    regulatoryBodies: ['AIRP (Pharma)', 'CODINORM (Standards)', 'Douanes Ivoiriennes'],
    distributorNetworkCount: 'Verified on request',
    languages: ['French (Official)', 'Baoulé', 'Dioula'],
    overview: "The powerhouse of Francophone West Africa. Abidjan offers a sophisticated banking and distribution hub connecting the 8-nation UEMOA customs union with unified CFA currency stability.",
    prioritySectors: ['Industrial Machinery', 'FMCG & Premium Food', 'Construction & Infrastructure', 'Medical Equipment', 'Cold Chain Technology'],
    status: 'Active Core'
  },
  {
    id: 'togo',
    name: 'Togo',
    flag: '🇹🇬',
    capital: 'Lomé',
    commercialHub: 'Lomé',
    population: '9.9 Million',
    gdp: '$13 Billion (IMF 2026 projection)',
    currency: 'West African CFA Franc (XOF)',
    keyPorts: ['Autonomous Port of Lomé (Deep Natural Water Port)'],
    coordinates: [462, 320],
    regulatoryBodies: ['ANTM (Pharma)', 'Haute Autorité de la Qualité (HAQCER)', 'OTR Customs'],
    distributorNetworkCount: 'Verified on request',
    languages: ['French (Official)', 'Ewe', 'Kabiye'],
    overview: "Host of the only deep-water natural transshipment port in West Africa, capable of receiving 3rd-generation container vessels. An exceptional redistribution corridor to Burkina Faso, Mali, and Niger.",
    prioritySectors: ['Transshipment Distribution', 'Automotive Spares', 'Hardware & Tools', 'Beverages & Packaged Goods', 'Apparel'],
    status: 'Active Core'
  },
  {
    id: 'benin',
    name: 'Benin',
    flag: '🇧🇯',
    capital: 'Porto-Novo',
    commercialHub: 'Cotonou',
    population: '15+ Million',
    gdp: '$27 Billion (IMF 2026 projection)',
    currency: 'West African CFA Franc (XOF)',
    keyPorts: ['Port of Cotonou (PAC)'],
    coordinates: [470, 318],
    regulatoryBodies: ['ABRP (Pharma)', 'ANM (Standards)', 'Douanes Béninoises'],
    distributorNetworkCount: 'Verified on request',
    languages: ['French (Official)', 'Fon', 'Yoruba'],
    overview: 'Strategic transit gateway bordering Nigeria and Niger. Cotonou represents a high-velocity merchant corridor for international brands seeking rapid multi-country regional spillover.',
    prioritySectors: ['Textiles & Footwear', 'Agricultural Tools', 'Dry Packaged Foods', 'Electrical Appliances', 'Plastics & Polymers'],
    status: 'Active Core'
  }
];

export const GLOBAL_CONNECTIONS: TradeConnection[] = [
  // Asia to West Africa
  {
    id: 'tc-1',
    originContinent: 'Asia',
    originCity: 'Shanghai',
    destinationCountry: 'Nigeria',
    destinationCity: 'Lagos',
    fromCoords: [780, 290],
    toCoords: [480, 315],
    sector: 'Consumer Electronics & Solar Energy',
    status: 'Trade Route',
    volume: ''
  },
  {
    id: 'tc-2',
    originContinent: 'Asia',
    originCity: 'Tokyo / Seoul',
    destinationCountry: 'Ghana',
    destinationCity: 'Accra',
    fromCoords: [820, 250],
    toCoords: [450, 320],
    sector: 'Automotive Spares & Precision Machinery',
    status: 'Trade Route',
    volume: ''
  },
  // Europe to West Africa
  {
    id: 'tc-3',
    originContinent: 'Europe',
    originCity: 'Frankfurt / Paris',
    destinationCountry: "Côte d'Ivoire",
    destinationCity: 'Abidjan',
    fromCoords: [500, 190],
    toCoords: [430, 325],
    sector: 'Pharmaceuticals & Food Processing',
    status: 'Trade Route',
    volume: ''
  },
  {
    id: 'tc-4',
    originContinent: 'Europe',
    originCity: 'London / Rotterdam',
    destinationCountry: 'Nigeria',
    destinationCity: 'Lagos',
    fromCoords: [480, 175],
    toCoords: [480, 315],
    sector: 'Industrial Equipment & FMCG Brands',
    status: 'Trade Route',
    volume: ''
  },
  // North America to West Africa
  {
    id: 'tc-5',
    originContinent: 'North America',
    originCity: 'New York / Chicago',
    destinationCountry: 'Ghana',
    destinationCity: 'Accra',
    fromCoords: [230, 210],
    toCoords: [450, 320],
    sector: 'Medical Devices & Specialty Tech',
    status: 'Trade Route',
    volume: ''
  },
  // Middle East to West Africa
  {
    id: 'tc-7',
    originContinent: 'Middle East',
    originCity: 'Dubai / Riyadh',
    destinationCountry: 'Togo & Benin',
    destinationCity: 'Lomé / Cotonou',
    fromCoords: [590, 260],
    toCoords: [462, 320],
    sector: 'Building Materials & Wholesale Trade',
    status: 'Trade Route',
    volume: ''
  },
  // South America to Africa
  {
    id: 'tc-8',
    originContinent: 'South America',
    originCity: 'São Paulo',
    destinationCountry: 'Nigeria',
    destinationCity: 'Lagos',
    fromCoords: [310, 390],
    toCoords: [480, 315],
    sector: 'Agri-food Commodities & Packaging',
    status: 'Trade Route',
    volume: ''
  },
  // Oceania to Africa
  {
    id: 'tc-9',
    originContinent: 'Oceania',
    originCity: 'Sydney / Melbourne',
    destinationCountry: 'Ghana',
    destinationCity: 'Tema / Accra',
    fromCoords: [880, 420],
    toCoords: [450, 320],
    sector: 'Agri-Science & Mining Innovations',
    status: 'Trade Route',
    volume: ''
  }
];
