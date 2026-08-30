import React, { useState } from 'react';
import { 
  Globe2, 
  MapPin, 
  Ship, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Coins, 
  FileText,
  Anchor,
  Compass,
  ArrowUpRight
} from 'lucide-react';
import { NavPage, AfricanMarket, OriginRegion } from '../types';
import { AFRICAN_MARKETS, ORIGIN_REGIONS, GLOBAL_CONNECTIONS } from '../data/tradeNetworkData';
import { GlobalTradeMap } from '../components/GlobalTradeMap';

interface GlobalMarketsPageProps {
  onNavigate: (page: NavPage) => void;
  onSelectMarket: (market: AfricanMarket) => void;
  onOpenAssessment: () => void;
}

export const GlobalMarketsPage: React.FC<GlobalMarketsPageProps> = ({
  onNavigate,
  onSelectMarket,
  onOpenAssessment
}) => {
  const [selectedContinent, setSelectedContinent] = useState<string>('asia');

  const activeOrigin = ORIGIN_REGIONS.find(r => r.id === selectedContinent) || ORIGIN_REGIONS[0];

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Page Header */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Globe2 className="w-3.5 h-3.5" />
          <span>CONTINENTAL TRADE HIGHWAYS</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          Global Corridors into <span className="gold-gradient-text">African Commercial Hubs</span>.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          We bridge corporate exporters from Asia, Europe, the Americas, Middle East, and Oceania with high-velocity distribution arteries across West, Central, and Pan-Africa.
        </p>
      </section>

      {/* Interactive Global Map */}
      <section className="mt-12 px-6 lg:px-12 max-w-7xl mx-auto">
        <GlobalTradeMap 
          onSelectMarket={onSelectMarket}
          onExploreServices={() => onNavigate('services')}
        />
      </section>

      {/* CONTINENT-BY-CONTINENT EXPORT PROFILES */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-amber-500/20 pb-4">
          <div>
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              ORIGIN CONTINENTS & SECTOR DYNAMICS
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Tailored Corridors for Global Exporters
            </h2>
          </div>

          <div className="text-xs text-slate-400 font-mono-telemetry">
            SELECT ORIGIN REGION:
          </div>
        </div>

        {/* Continent Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {ORIGIN_REGIONS.map((origin) => (
            <button
              key={origin.id}
              onClick={() => setSelectedContinent(origin.id)}
              className={`p-3.5 rounded-xl text-left border text-xs font-semibold transition-all ${
                selectedContinent === origin.id
                  ? 'bg-amber-400 text-black border-amber-400 shadow-md shadow-amber-950/40'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              <div className="text-sm font-bold">{origin.name}</div>
              <div className="text-[10px] opacity-80 mt-0.5 font-mono-telemetry">
                [{origin.code}]
              </div>
            </button>
          ))}
        </div>

        {/* Selected Continent Deep-Dive Card */}
        <div className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#080D18] to-[#04070C] border border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center space-x-3">
              <h3 className="text-2xl font-serif font-bold text-white">
                {activeOrigin.name} ➔ African Trade Corridors
              </h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-telemetry bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {activeOrigin.sampleDealVolume}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeOrigin.description}
            </p>

            <div>
              <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                KEY EXPORT POWERHOUSES & CITIES:
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeOrigin.cities.map((city, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300">
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                DOMINANT EXPORT SECTORS FOR THIS CORRIDOR:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeOrigin.keyExportSectors.map((sector, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-black/40 border border-slate-800 text-xs flex items-center space-x-2 text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{sector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8">
            <div className="space-y-3">
              <div className="text-xs font-mono-telemetry uppercase text-amber-400">
                PRIMARY ENTRY HUB TARGETS IN AFRICA
              </div>
              <div className="space-y-2">
                {AFRICAN_MARKETS.filter(m => m.status === 'Active Core').slice(0, 4).map((m) => (
                  <div key={m.id} className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span>{m.flag}</span>
                      <span className="font-semibold text-white">{m.name}</span>
                    </div>
                    <span className="text-amber-300 font-mono-telemetry">{m.distributorNetworkCount.split(' ')[0]} Wholesalers</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate('contact')}
              className="w-full py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center space-x-2 cursor-pointer shadow-md shadow-amber-950/40"
            >
              <span>Initiate Corridor Strategy from {activeOrigin.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* MARITIME DEEP-SEA PORTS & LOGISTICS GATEWAYS */}
      <section className="mt-20 py-16 bg-[#04070C] border-y border-amber-500/15 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              MARITIME & AIR CARGO ACCESS POINTS
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">
              Strategic Deep-Water Port Infrastructure
            </h2>
            <p className="text-xs text-slate-400">
              Clearance intelligence and expedited customs processing across West Africa’s primary ocean terminals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                port: 'Lekki Deep Sea Port & Apapa Complex',
                country: 'Nigeria (Lagos)',
                specs: '16.5m draft, capable of receiving 18,000 TEU mega-vessels. Integrated customs free zone.',
                capacity: '2.7M TEU Annual Capacity'
              },
              {
                port: 'Autonomous Port of Abidjan (PAA)',
                country: "Côte d'Ivoire (Abidjan)",
                specs: '16m second container terminal, primary transshipment gateway for Burkina Faso, Mali & Niger.',
                capacity: '1.5M TEU Annual Capacity'
              },
              {
                port: 'Port of Tema & Takoradi',
                country: 'Ghana (Tema / Accra)',
                specs: 'Meridian Port Services (MPS) Terminal 3, ultra-modern automated container handling.',
                capacity: '2.0M TEU Annual Capacity'
              },
              {
                port: 'Autonomous Port of Dakar (PAD)',
                country: 'Senegal (Dakar)',
                specs: 'Atlantic deep-water nexus with direct sea-rail connections to Bamako corridor.',
                capacity: '900k TEU Annual Capacity'
              },
              {
                port: 'Autonomous Port of Lomé',
                country: 'Togo (Lomé)',
                specs: 'Natural deep-water basin (16.6m), leading transshipment terminal in West Africa.',
                capacity: '1.8M TEU Annual Capacity'
              },
              {
                port: 'Port of Cotonou (PAC)',
                country: 'Benin (Cotonou)',
                specs: 'High-velocity merchant transit corridor providing duty-bonded transfer into Nigeria and Niger.',
                capacity: '750k TEU Annual Capacity'
              }
            ].map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-gradient-to-b from-[#0A111F] to-[#060911] border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono-telemetry uppercase font-bold">
                  <Anchor className="w-4 h-4" />
                  <span>{p.country}</span>
                </div>
                <h3 className="text-base font-serif font-bold text-white">
                  {p.port}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {p.specs}
                </p>
                <div className="pt-3 border-t border-slate-800 text-[11px] font-mono-telemetry text-emerald-400">
                  {p.capacity}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AfCFTA & REGIONAL INTEGRATION */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-[#0C1322] via-[#080D18] to-[#05080E] border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
              THE 54-NATION FREE TRADE BLOC
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Leverage the Power of AfCFTA & Regional Treaties
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Entering through anchor nations like Nigeria, Ghana, or Côte d’Ivoire unlocks preferential zero-tariff trading rules across ECOWAS, UEMOA, and the African Continental Free Trade Area. We structure your entry to maximize regional duty exemptions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-950/50 cursor-pointer flex items-center space-x-2"
            >
              <span>Consult On Regional Tariffs</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
