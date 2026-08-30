import { IndustrySector } from '../types';

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    id: 'fmcg',
    title: 'Consumer Goods & FMCG',
    subtitle: 'High-Velocity Packaged Foods, Personal Care, and Beverages',
    description: 'Rapidly growing middle-class urban populations across Lagos, Accra, and Abidjan are driving exponential demand for quality packaged foods, household hygiene products, and personal cosmetics.',
    growthRate: '+8.4% Annual Market CAGR',
    highDemandProducts: [
      'Fortified Dairy & Infant Nutrition',
      'Personal Hygiene & Premium Skincare',
      'Condiments, Sauces & Dry Culinary Ingredients',
      'Non-Alcoholic Functional Beverages',
      'Household Cleaning & Laundry Detergents'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Senegal', 'Kenya'],
    keyRegulatoryChecklist: ['NAFDAC Food Certification', 'FDA Ghana Import Registration', 'UEMOA Free Circulation Permit', 'Barcoding & French/English Labeling']
  },
  {
    id: 'industrial',
    title: 'Industrial Equipment & Heavy Machinery',
    subtitle: 'Capital Goods, Automation, Agricultural & Construction Tools',
    description: 'National industrialization agendas and infrastructure projects require dependable international machinery, spare parts, processing equipment, and electrical hardware.',
    growthRate: '+11.2% Annual Market CAGR',
    highDemandProducts: [
      'Agro-Processing Mills & Packaging Machines',
      'Diesel & Hybrid Heavy Generators',
      'Civil Construction & Earthmoving Machinery',
      'Industrial Electric Motors & Switchgear',
      'CNC Machinery & Metal Fabrication Systems'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Togo', 'Benin'],
    keyRegulatoryChecklist: ['SONCAP Standards Compliance', 'GSA Import Certificate', 'Machinery Safety & Voltage Standards', 'Customs Tariff Classification (HS 84/85)']
  },
  {
    id: 'health',
    title: 'Healthcare & Pharmaceuticals',
    subtitle: 'Essential Therapeutics, Diagnostics, and Hospital Medical Devices',
    description: 'Sub-Saharan Africa accounts for over 25% of global disease burden but produces under 3% of medical supplies locally. We bridge licensed global pharmaceutical manufacturers with authorized hospital suppliers and pharmacy chains.',
    growthRate: '+9.8% Annual Market CAGR',
    highDemandProducts: [
      'Cardiovascular & Metabolic Prescription Therapeutics',
      'Point-of-Care Diagnostic Test Kits & Ultrasound Units',
      'Sterile Surgical Disposables & Hospital Furniture',
      'Nutraceuticals, Vitamins & Specialty Supplements',
      'Cold-Chain Temperature Sensitive Biologics'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Senegal'],
    keyRegulatoryChecklist: ['NAFDAC Pharma Registration Dossier (CTD format)', 'FDA Ghana Drug Master File Submission', 'AIRP Registration (Ivory Coast)', 'WHO Good Distribution Practices (GDP) Audit']
  },
  {
    id: 'energy',
    title: 'Solar & Renewable Energy',
    subtitle: 'Commercial & Industrial Solar, Off-Grid Systems, Energy Storage',
    description: 'Bridging commercial energy deficits with distributed rooftop solar, lithium storage systems, and micro-grid solutions for factories, farms, and residential estates.',
    growthRate: '+16.5% Annual Market CAGR',
    highDemandProducts: [
      'Tier-1 Monocrystalline Solar PV Modules',
      'Hybrid Inverters (5kW to 500kW Commercial Units)',
      'Lithium Iron Phosphate (LiFePO4) Battery Racks',
      'Solar-Powered Agricultural Water Pumps',
      'Smart Pre-Paid Metering Systems & Energy Management'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', 'Senegal', 'Togo', 'Benin'],
    keyRegulatoryChecklist: ['SONCAP Electrical Safety Certification', 'NEMSA Grid Connection Standards (Nigeria)', 'Energy Commission Import Licenses (Ghana)', 'AfCFTA Clean Energy Tariff Exemptions']
  },
  {
    id: 'tech',
    title: 'Consumer Electronics & Computing',
    subtitle: 'Mobile Devices, Smart Home Systems, Accessories, and IT Hardware',
    description: 'Africa’s digital revolution is fueling insatiable appetite for durable, energy-efficient smartphones, laptop computers, smart home accessories, and audio hardware.',
    growthRate: '+12.7% Annual Market CAGR',
    highDemandProducts: [
      'High-Durability Smartphones & Tablets',
      'Heavy-Duty Power Banks & Surge Protectors',
      'Smart Home Security & CCTV Infrastructure',
      'Commercial POS Terminals & Smart Retail Displays',
      'Refurbished & New Enterprise Laptops'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Senegal', 'Benin'],
    keyRegulatoryChecklist: ['NCC Type Approval (Nigeria Communications Commission)', 'NCA Ghana Certification', 'ARTCI Type Approval (Ivory Coast)', 'CE / RoHS Documentation Verification']
  },
  {
    id: 'agri',
    title: 'Agri-Tech & Food Processing',
    subtitle: 'Precision Farming Tools, Grain Storage, Organic Fertilizers, Irrigation',
    description: 'Modernizing smallholder and commercial farming ecosystems with drip irrigation, cold storage hubs, organic soil enhancers, and post-harvest preservation technology.',
    growthRate: '+14.1% Annual Market CAGR',
    highDemandProducts: [
      'Solar Cold Hubs for Fruit & Vegetable Storage',
      'Drip & Micro-Sprinkler Irrigation Equipment',
      'Bio-Pesticides & Soluble Soil Nutrients',
      'Grain Drying Silos & Vacuum Storage Bags',
      'Feed Milling & Pelleting Machinery'
    ],
    targetAfricanMarkets: ['Nigeria', 'Ghana', "Côte d'Ivoire", 'Senegal', 'Togo'],
    keyRegulatoryChecklist: ['Ministry of Agriculture Fertilizer Approvals', 'Plant Quarantine Inspection Protocols', 'GSA Food Contact Material Standards', 'UEMOA Agro-Chemical Harmonized List']
  }
];
