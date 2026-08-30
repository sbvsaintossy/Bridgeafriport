import React, { useState } from 'react';
import { 
  Globe2, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  TrendingUp, 
  Search, 
  Users, 
  FileCheck, 
  Briefcase, 
  ChevronRight, 
  Layers, 
  Scale, 
  Compass, 
  Share2, 
  Target, 
  Network, 
  Building2, 
  Lock, 
  ArrowUpRight, 
  Sparkles,
  Award,
  BarChart3,
  Flame,
  Check
} from 'lucide-react';
import { NavPage, ServiceItem, AfricanMarket } from '../types';
import { SERVICES_LIST } from '../data/servicesData';
import { AFRICAN_MARKETS, ORIGIN_REGIONS } from '../data/tradeNetworkData';
import { INDUSTRY_SECTORS } from '../data/sectorsData';
import { INSTITUTIONAL_METRICS, OPERATING_TENETS, CASE_STUDIES } from '../data/leadershipData';
import { GlobalTradeMap } from '../components/GlobalTradeMap';

interface HomePageProps {
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
  onSelectService: (service: ServiceItem) => void;
  onSelectMarket: (market: AfricanMarket) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenAssessment,
  onSelectService,
  onSelectMarket
}) => {
  const [activeTabSector, setActiveTabSector] = useState<string>('fmcg');

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Ambient Radial Lights & Grid */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-radial from-amber-500/12 via-amber-950/5 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute inset-0 subtle-grid-pattern opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          {/* Sovereign Eyebrow Badge */}
          <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 via-amber-600/10 to-transparent border border-amber-500/30 text-amber-300 text-xs font-mono-telemetry tracking-widest uppercase mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>GLOBAL MARKET ENTRY & IN-COUNTRY SALES AGENCY</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Headline & Positioning */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.08]">
                Connecting <span className="gold-gradient-text">Global Businesses</span> to African Markets.
              </h1>

              <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                Bridgeafriport helps manufacturers, exporters, brands, and investors establish meaningful commercial relationships across Africa through market intelligence, distributor sourcing, customer acquisition, and long-term sales representation.
              </p>

              {/* Supporting Triad Statement */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20 backdrop-blur-md max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="flex items-center space-x-2 text-slate-200">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-medium">Local expertise.</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-200">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-medium">Verified networks.</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-200">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="font-medium">Performance growth.</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-contact-cta"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] flex items-center space-x-2 cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  id="hero-services-cta"
                  onClick={() => onNavigate('services')}
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>Explore Services</span>
                  <Layers className="w-4 h-4 text-amber-400" />
                </button>

                <button
                  id="hero-assessment-cta"
                  onClick={onOpenAssessment}
                  className="px-5 py-3.5 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>Market Readiness Tool</span>
                </button>
              </div>

              {/* Non-Inventory Operating Assurance Badge */}
              <div className="pt-2 flex items-center space-x-2 text-[11px] text-slate-400 font-mono-telemetry">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Inventory Holding Risk • Commission & Retainer Alignment • Direct Distributor Contracts</span>
              </div>
            </div>

            {/* Right Telemetry Column: Continents & Corridors Snapshot */}
            <div className="lg:col-span-5 space-y-4">
              <div className="luxury-card p-6 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="text-xs font-mono-telemetry uppercase text-amber-400 tracking-wider">
                    CROSS-CONTINENTAL NETWORK
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-400 font-mono-telemetry">
                    6 CONTINENTS ➔ AFRICA
                  </span>
                </div>

                <div className="py-4 space-y-3">
                  <div className="text-xs text-slate-300 leading-relaxed">
                    Connecting corporate exporters from <strong className="text-white">Asia, Europe, North America, South America, Middle East, and Oceania</strong> with verified commercial distribution nodes across West, Central, and Pan-Africa.
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono-telemetry pt-2">
                    <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800">
                      <div className="text-[10px] text-slate-500">CORE CORRIDORS</div>
                      <div className="text-amber-300 font-bold mt-0.5">Nigeria, Ghana, CI, Senegal, Togo, Benin</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800">
                      <div className="text-[10px] text-slate-500">OPERATING MODEL</div>
                      <div className="text-emerald-400 font-bold mt-0.5">Performance Agency</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Institutional Governance:</span>
                  <span className="text-slate-200 font-medium font-mono-telemetry">FCPA / UK Bribery Act Compliant</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL METRICS STRIP */}
      <section className="border-y border-amber-500/20 bg-[#04070D]/90 py-10 px-6 lg:px-12 relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {INSTITUTIONAL_METRICS.map((metric, idx) => (
            <div 
              key={idx} 
              className="p-5 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-amber-500/30 transition-colors"
            >
              <div className="text-2xl lg:text-3xl font-serif font-bold text-white font-mono-telemetry">
                <span className="text-amber-400">{metric.value}</span>
              </div>
              <div className="text-xs font-bold text-slate-200 uppercase tracking-wide mt-1">
                {metric.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 leading-normal">
                {metric.subtext}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SIGNATURE VISUAL SYSTEM: GLOBAL TRADE NETWORK VISUALIZATION */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 relative overflow-hidden bg-gradient-to-b from-[#05080E] via-[#080D18] to-[#05080E]">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
              <Globe2 className="w-3.5 h-3.5" />
              <span>THE SIGNATURE VISUAL SYSTEM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-wide">
              Global Trade Network: World-to-Africa Corridors
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Africa is the world’s final great frontier consumer and industrial growth engine. We illustrate and manage direct commercial trade pipelines from every major manufacturing continent directly into West, Central, and Pan-African distribution arteries.
            </p>
          </div>

          {/* Interactive Dynamic World Map */}
          <GlobalTradeMap 
            onSelectMarket={onSelectMarket}
            onExploreServices={() => onNavigate('services')}
          />
        </div>
      </section>

      {/* COMPANY POSITIONING: NOT LOGISTICS, BUT STRATEGIC MARKET-ENTRY PARTNER */}
      <section className="py-20 px-6 lg:px-12 bg-[#04070C] border-y border-amber-500/15 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400 font-semibold">
                CLEAR CORPORATE POSITIONING
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                Not a Logistics Firm or Trader. <br />
                Your <span className="gold-gradient-text">Strategic Market-Entry</span> Partner.
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Bridgeafriport is not a freight forwarder, trading company, or warehouse operator. We do not purchase or speculate on inventory. Instead, we serve as your elite commercial extension in Africa—aligning our success directly with yours.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    title: 'Local In-Market Expertise',
                    desc: 'On-the-ground executive directors in Lagos, Accra, Abidjan, and Dakar navigating language, culture, retail hierarchies, and trade nuances.'
                  },
                  {
                    title: 'Verified Distribution Networks',
                    desc: 'Direct access to solvent, audited wholesalers, supermarket retail syndicates, and institutional procurement desks.'
                  },
                  {
                    title: 'Performance-Aligned Compensation',
                    desc: 'Compensated through milestone retainers and performance-based commissions on verified sales volume.'
                  },
                  {
                    title: 'Long-Term Sales Representation',
                    desc: 'We do not simply broker a one-off deal; we manage distributor sell-through and brand expansion continuously.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start space-x-3">
                    <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="luxury-card p-6 lg:p-8 rounded-2xl border border-amber-500/30 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <h3 className="text-lg font-serif font-bold text-white">
                    The Bridgeafriport Operating Mandate
                  </h3>
                  <Lock className="w-4 h-4 text-amber-400" />
                </div>

                <div className="space-y-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800">
                    <div className="text-[10px] font-mono-telemetry uppercase text-amber-400">OUR MISSION</div>
                    <div className="text-white font-medium mt-1 leading-relaxed">
                      To make African market expansion accessible, transparent, and predictably profitable for international manufacturers, exporters, and investors worldwide.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800">
                    <div className="text-[10px] font-mono-telemetry uppercase text-amber-400">ZERO INVENTORY RISK</div>
                    <div className="text-slate-300 mt-1 leading-relaxed">
                      Clients maintain 100% legal ownership of their products until title transfers directly to pre-screened local distributors backed by secure Letters of Credit and escrow agreements.
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800">
                    <div className="text-[10px] font-mono-telemetry uppercase text-amber-400">REGULATORY SHIELD</div>
                    <div className="text-slate-300 mt-1 leading-relaxed">
                      Direct management of national certification agencies (NAFDAC, FDA Ghana, SONCAP, UEMOA standardizations) ensuring zero compliance violations or port delays.
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('model')}
                  className="w-full py-3 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Read Detailed Business Model & Framework</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE 10 STRATEGIC PRACTICE AREAS (SERVICES PREVIEW) */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 relative bg-[#05080E]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-amber-500/20 pb-6">
            <div>
              <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400 mb-1">
                COMPREHENSIVE PRACTICE SUITE
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-wide">
                10 Strategic Market Entry Services
              </h2>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                Structured for measurable commercial outcomes, rapid channel penetration, and risk-mitigated African execution.
              </p>
            </div>

            <button
              onClick={() => onNavigate('services')}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>View Full Services Directory</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 10 Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICES_LIST.map((service) => (
              <div
                key={service.number}
                onClick={() => onSelectService(service)}
                className="p-5 rounded-xl bg-gradient-to-b from-[#0B1220] to-[#070B14] border border-slate-800 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer shadow-lg hover:shadow-amber-950/30"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xl font-mono-telemetry font-bold text-amber-400">
                      {service.number}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-amber-400 transition-colors" />
                  </div>

                  <h3 className="text-sm font-serif font-bold text-white group-hover:text-amber-300 transition-colors mb-2 leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-[11px] text-slate-400 line-clamp-3 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono-telemetry text-slate-500 group-hover:text-amber-400/90">
                  <span>{service.timeline}</span>
                  <span className="text-slate-400 group-hover:text-white">Details →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE 6 AFRICAN MARKETS RADAR & EXPANSION STATEMENT */}
      <section className="py-20 px-6 lg:px-12 bg-[#04070D] border-y border-amber-500/15">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              COMMERCIAL JURISDICTIONS
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              6 Active Core Markets in West Africa
            </h2>
            <p className="text-xs text-slate-400">
              Immediate in-market distributor coverage across Nigeria, Ghana, Togo, Benin, Côte d’Ivoire, and Senegal.
            </p>
          </div>

          {/* 6 Country Dossier Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AFRICAN_MARKETS.filter(m => m.status === 'Active Core').map((market) => (
              <div
                key={market.id}
                onClick={() => onSelectMarket(market)}
                className="p-6 rounded-2xl bg-gradient-to-br from-[#0C1424] to-[#070B14] border border-amber-500/20 hover:border-amber-400/60 transition-all group cursor-pointer shadow-xl"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl">{market.flag}</span>
                    <div>
                      <h3 className="text-lg font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                        {market.name}
                      </h3>
                      <span className="text-[11px] text-slate-400 font-mono-telemetry">
                        Hub: {market.commercialHub}
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono-telemetry">
                    ACTIVE CORE
                  </span>
                </div>

                <div className="py-4 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-mono-telemetry">Population:</span>
                    <span className="font-semibold text-white">{market.population}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-mono-telemetry">GDP Scale:</span>
                    <span className="font-semibold text-emerald-400">{market.gdp.split(' ')[0]} {market.gdp.split(' ')[1]}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-mono-telemetry">Vetted Distributors:</span>
                    <span className="font-semibold text-amber-300">{market.distributorNetworkCount.split(' ')[0]}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-mono-telemetry">Key Ports:</span>
                    <span className="text-slate-300 truncate max-w-[170px]">{market.keyPorts[0]}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-amber-400">
                  <span>Explore Market Dossier</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Pan-African Continuous Expansion Statement */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 via-[#0B1322] to-emerald-500/10 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-left">
              <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
                PAN-AFRICAN EXPANSION HORIZON
              </div>
              <h4 className="text-lg font-serif font-bold text-white">
                Continuously Expanding Distribution Corridors Across Africa
              </h4>
              <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                Bridgeafriport is actively onboarding verified master distributors, corporate buyer networks, and regulatory desks across Kenya (East Africa), South Africa (SADC), Egypt (North Africa), and Rwanda to provide seamless 54-nation market connectivity under AfCFTA.
              </p>
            </div>

            <button
              onClick={() => onNavigate('markets')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-md shadow-amber-950/50 cursor-pointer shrink-0"
            >
              Explore Full Continental Network
            </button>
          </div>
        </div>
      </section>

      {/* KEY INDUSTRY SECTORS MATRIX */}
      <section className="py-20 px-6 lg:px-12 bg-[#05080E]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400 mb-1">
                SECTORIAL MASTERY
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                Target High-Growth Industry Sectors
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Structured commercial channels for high-demand consumer and industrial categories.
              </p>
            </div>

            <button
              onClick={() => onNavigate('sectors')}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-200 bg-slate-900 border border-slate-700 hover:border-amber-400 transition-colors flex items-center space-x-1.5 cursor-pointer self-start md:self-auto"
            >
              <span>View All Sector Profiles</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

          {/* Sector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
            {INDUSTRY_SECTORS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveTabSector(sec.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all text-left ${
                  activeTabSector === sec.id
                    ? 'bg-amber-400 text-black shadow-md shadow-amber-950/40'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <div className="truncate">{sec.title}</div>
                <div className="text-[9px] opacity-75 font-mono-telemetry">{sec.growthRate.split(' ')[0]}</div>
              </button>
            ))}
          </div>

          {/* Active Sector Showcase Card */}
          {(() => {
            const currentSector = INDUSTRY_SECTORS.find(s => s.id === activeTabSector) || INDUSTRY_SECTORS[0];
            return (
              <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#070C15] to-[#04070C] border border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center space-x-3">
                    <h3 className="text-2xl font-serif font-bold text-white">
                      {currentSector.title}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-telemetry font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      {currentSector.growthRate}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-200/90 font-medium">
                    {currentSector.subtitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentSector.description}
                  </p>

                  <div>
                    <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                      HIGH-DEMAND PRODUCT CATEGORIES:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {currentSector.highDemandProducts.map((prod, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs flex items-center space-x-2 text-slate-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                          <span>{prod}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8">
                  <div>
                    <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                      REGULATORY PREREQUISITES & STANDARDS:
                    </h4>
                    <div className="space-y-2">
                      {currentSector.keyRegulatoryChecklist.map((reg, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-slate-800 text-xs text-slate-300 flex items-start space-x-2">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{reg}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 space-y-2">
                    <div className="text-xs text-slate-400">
                      Primary Target Markets: <strong className="text-white">{currentSector.targetAfricanMarkets.join(', ')}</strong>
                    </div>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="w-full py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-amber-950/40"
                    >
                      <span>Inquire About {currentSector.title} Distribution</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* INSTITUTIONAL CASE STUDIES STRIP */}
      <section className="py-20 px-6 lg:px-12 bg-[#04070D] border-t border-amber-500/15">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              PROVEN EXPANSION TRACK RECORD
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Institutional Trade & Distribution Precedents
            </h2>
            <p className="text-xs text-slate-400">
              How global manufacturers scale across Africa with zero inventory speculation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0A111F] to-[#060A12] border border-slate-800 hover:border-amber-500/40 transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono-telemetry text-amber-400 uppercase font-semibold">
                      {study.clientRegion} ➔ {study.market}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 font-mono-telemetry">
                      {study.sector}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-white">
                    {study.clientCountry} Manufacturer Expansion
                  </h3>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-black/40 border border-slate-800 text-slate-400">
                      <strong className="text-slate-300">Challenge:</strong> {study.challenge}
                    </div>
                    <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-300">
                      <strong className="text-amber-300">Bridgeafriport Execution:</strong> {study.solution}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <div className="grid grid-cols-3 gap-2 text-center font-mono-telemetry">
                    {study.metrics.map((m, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-black/50 border border-slate-800">
                        <div className="text-xs font-bold text-amber-300">{m.value}</div>
                        <div className="text-[9px] text-slate-500 uppercase mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL HIGH-IMPACT INSTITUTIONAL CTA */}
      <section className="py-24 px-6 lg:px-12 relative overflow-hidden bg-gradient-to-t from-[#020408] to-[#080D18]">
        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-mono-telemetry tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>GLOBAL ADVISORY & SALES MANDATE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Ready to Establish Your Commercial Gateway into Africa?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Schedule a private scoping consultation with our senior regional directors in Lagos, Accra, Abidjan, London, or Dubai. We evaluate market feasibility, distributor appetite, and regulatory pathways with total institutional confidentiality.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_45px_rgba(212,175,55,0.7)] flex items-center space-x-2 cursor-pointer"
            >
              <span>Schedule Private Executive Consultation</span>
              <ArrowUpRight className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenAssessment}
              className="px-7 py-4 rounded-xl text-sm font-semibold text-amber-300 bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Launch Market Feasibility Tool</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
