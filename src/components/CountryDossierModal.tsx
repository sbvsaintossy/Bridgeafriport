import React from 'react';
import { 
  X, 
  MapPin, 
  Ship, 
  ShieldCheck, 
  Users, 
  Coins, 
  FileCheck, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Building2,
  Globe2
} from 'lucide-react';
import { AfricanMarket } from '../types';

interface CountryDossierModalProps {
  market: AfricanMarket | null;
  onClose: () => void;
  onSelectServiceForMarket: (marketName: string) => void;
}

export const CountryDossierModal: React.FC<CountryDossierModalProps> = ({
  market,
  onClose,
  onSelectServiceForMarket
}) => {
  if (!market) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#090E1A] border border-amber-500/35 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-500/20 bg-[#05080E]/95">
          <div className="flex items-center space-x-3.5">
            <span className="text-3xl">{market.flag}</span>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-serif font-bold text-white tracking-wide">
                  {market.name} Market Dossier
                </h3>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                  market.status === 'Active Core' 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                    : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}>
                  {market.status}
                </span>
              </div>
              <div className="text-[11px] font-mono-telemetry text-slate-400">
                Commercial Hub: <strong className="text-slate-200">{market.commercialHub}</strong> | Capital: {market.capital}
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-200">
          {/* Key Macro Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <Users className="w-3 h-3 text-amber-400" />
                <span>POPULATION</span>
              </div>
              <div className="text-base font-bold text-white mt-1">{market.population}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                <span>EST. GDP SCALE</span>
              </div>
              <div className="text-base font-bold text-emerald-400 mt-1">{market.gdp.split(' ')[0]} {market.gdp.split(' ')[1]}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <Coins className="w-3 h-3 text-amber-400" />
                <span>CURRENCY</span>
              </div>
              <div className="text-xs font-bold text-slate-200 mt-1 truncate">{market.currency}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <Globe2 className="w-3 h-3 text-blue-400" />
                <span>OFFICIAL LANGUAGES</span>
              </div>
              <div className="text-xs font-bold text-slate-200 mt-1 truncate">{market.languages.slice(0, 2).join(', ')}</div>
            </div>
          </div>

          {/* Market Strategic Overview */}
          <div className="p-4 rounded-xl bg-black/40 border border-slate-800">
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-1.5 flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>MARKET STRATEGIC POSITIONING & ECONOMIC DYNAMICS</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {market.overview}
            </p>
          </div>

          {/* Port Infrastructure & Maritime Entry Points */}
          <div>
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-2 flex items-center space-x-1.5">
              <Ship className="w-3.5 h-3.5" />
              <span>KEY DEEP-SEA PORTS & MARITIME GATEWAYS</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {market.keyPorts.map((port, idx) => (
                <div 
                  key={idx}
                  className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs flex items-center space-x-2 text-slate-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{port}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Regulatory Clearance & Standards Bodies */}
          <div>
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-2 flex items-center space-x-1.5">
              <FileCheck className="w-3.5 h-3.5" />
              <span>REGULATORY AUTHORITIES & STANDARDS CLEARANCE</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {market.regulatoryBodies.map((body, idx) => (
                <div 
                  key={idx}
                  className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs flex items-center space-x-2 text-slate-200"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{body}</span>
                </div>
              ))}
            </div>
          </div>

          {/* High-Growth Industry Sectors */}
          <div>
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-2">
              PRIORITY HIGH-DEMAND COMMERCIAL SECTORS
            </h4>
            <div className="flex flex-wrap gap-2">
              {market.prioritySectors.map((sector, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-medium"
                >
                  {sector}
                </span>
              ))}
            </div>
          </div>

          {/* Distributor Network Reach */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-[10px] font-mono-telemetry uppercase text-amber-400">
                AUDITED IN-COUNTRY DISTRIBUTION CHANNELS
              </div>
              <div className="text-base font-bold text-white mt-0.5">
                {market.distributorNetworkCount}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Direct access to wholesalers, modern supermarket buyers, and commercial contractors.
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onSelectServiceForMarket(market.name);
              }}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer shrink-0"
            >
              <span>Explore Market Entry Plan for {market.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
