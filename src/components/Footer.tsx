import React, { useState } from 'react';
import { 
  Globe2, 
  MapPin, 
  Mail, 
  Phone, 
  ArrowUpRight, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2,
  Building2,
  Lock
} from 'lucide-react';
import { NavPage } from '../types';
import { SERVICES_LIST } from '../data/servicesData';
import { AFRICAN_MARKETS } from '../data/tradeNetworkData';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAssessment }) => {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (dispatchEmail) {
      setSubscribed(true);
      setDispatchEmail('');
    }
  };

  return (
    <footer className="relative bg-[#03060B] border-t border-amber-500/20 text-slate-400 overflow-hidden">
      {/* Background Subtle Luxury Grid */}
      <div className="absolute inset-0 subtle-grid-pattern opacity-15 pointer-events-none" />
      
      {/* Top Institutional Banner */}
      <div className="border-b border-slate-800/80 bg-[#05080E]/90 py-10 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400 mb-1">
              SOVEREIGN-GRADE MARKET ENTRY ARCHITECTURE
            </div>
            <h3 className="text-xl lg:text-2xl font-serif font-bold text-white tracking-wide">
              Connecting Global Businesses to African Markets.
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Local expertise. Verified networks. Performance-driven growth across Africa. Zero inventory risk.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onOpenAssessment}
              className="px-5 py-3 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-400 transition-all cursor-pointer flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Evaluate Market Feasibility</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all shadow-lg shadow-amber-950/60 cursor-pointer flex items-center space-x-2"
            >
              <span>Private Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Hub Matrix */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 border border-amber-400/50 flex items-center justify-center">
                <div className="w-full h-full bg-[#05080E] rounded-[6px] flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-amber-300">BA</span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-white tracking-widest">
                  BRIDGEAFRIPORT
                </span>
                <span className="text-[9px] font-mono-telemetry uppercase text-amber-400/90 tracking-widest">
                  Global Trade & Market Entry
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Bridgeafriport is a global market entry, business development, distribution sourcing, and commission-based sales agency helping manufacturers, exporters, brands, and investors enter, test, promote, and scale their commercial footprint across Africa.
            </p>

            {/* In-Market Operational Hubs */}
            <div className="pt-2">
              <div className="text-[10px] font-mono-telemetry uppercase tracking-wider text-amber-400 mb-2">
                ACTIVE OPERATIONAL HUBS & LIAISON DESKS
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 font-mono-telemetry">
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Lagos (West Africa HQ)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Accra (Regional Office)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Abidjan (Francophone Hub)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" />
                  <span>Dakar (Atlantic Gateway)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>London (European Liaison)</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>Dubai (Middle East Liaison)</span>
                </div>
              </div>
            </div>

            {/* Regulatory Exemption / Non-Inventory Operating Disclaimer */}
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              <div className="flex items-center space-x-1.5 text-amber-400 font-bold mb-1">
                <Lock className="w-3 h-3" />
                <span>COMMERCIAL OPERATING POSITIONING</span>
              </div>
              Bridgeafriport is not a freight forwarder, logistics company, or trading company. Bridgeafriport does not purchase, warehouse, or hold inventory. We act as strategic market-entry and sales representation partners under a performance-aligned model built on commissions, retainers, and verified commercial growth.
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-3">
            <div className="text-xs font-mono-telemetry uppercase tracking-wider text-amber-400 font-semibold">
              CORPORATE NAVIGATION
            </div>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'home' as NavPage, label: 'Executive Overview' },
                { id: 'about' as NavPage, label: 'The Bridgeafriport Story' },
                { id: 'services' as NavPage, label: '10 Strategic Services' },
                { id: 'markets' as NavPage, label: 'Global Trade Network' },
                { id: 'model' as NavPage, label: 'Performance-Aligned Model' },
                { id: 'sectors' as NavPage, label: 'Target Industry Sectors' },
                { id: 'contact' as NavPage, label: 'Private Consultation & RFPs' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-amber-300 transition-colors flex items-center space-x-1 text-slate-400 hover:translate-x-1 transform duration-150 cursor-pointer"
                  >
                    <ChevronRight className="w-3 h-3 text-amber-500/60" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 10 Services Fast Index */}
          <div className="space-y-3">
            <div className="text-xs font-mono-telemetry uppercase tracking-wider text-amber-400 font-semibold">
              THE 10 PRACTICE AREAS
            </div>
            <ul className="space-y-1.5 text-[11px]">
              {SERVICES_LIST.map((srv) => (
                <li key={srv.number}>
                  <button
                    onClick={() => onNavigate('services')}
                    className="hover:text-amber-300 transition-colors flex items-center space-x-1.5 text-slate-400 text-left cursor-pointer"
                  >
                    <span className="text-amber-500/80 font-mono-telemetry">{srv.number}</span>
                    <span className="truncate max-w-[180px]">{srv.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Market Intelligence Dispatch */}
          <div className="space-y-3">
            <div className="text-xs font-mono-telemetry uppercase tracking-wider text-amber-400 font-semibold">
              AFRICAN TRADE INTELLIGENCE
            </div>
            <p className="text-xs text-slate-400">
              Receive confidential quarterly briefings on African tariff changes, port logistics, AfCFTA trade pacts, and vetted distributor trends.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={dispatchEmail}
                  onChange={(e) => setDispatchEmail(e.target.value)}
                  placeholder="executive@institution.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-md shadow-amber-950/40 cursor-pointer"
                >
                  Subscribe to Quarterly Briefings
                </button>
              </form>
            ) : (
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Subscription Confirmed. Next quarterly dispatch scheduled.</span>
              </div>
            )}

            <div className="pt-2 text-[10px] text-slate-500 font-mono-telemetry">
              CONFIDENTIAL • STRICTLY INSTITUTIONAL COMPLIANCE
            </div>
          </div>
        </div>

        {/* Covered Countries Strip */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono-telemetry text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-amber-400 uppercase font-semibold">CORE AFRICAN MARKETS:</span>
            {AFRICAN_MARKETS.map((m) => (
              <span key={m.id} className="flex items-center space-x-1 text-slate-300">
                <span>{m.flag}</span>
                <span>{m.name}</span>
              </span>
            ))}
          </div>

          <div className="text-slate-500 text-[11px]">
            ISO 9001 / FCPA & UK Bribery Act Compliant Practice Standards
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} BRIDGEAFRIPORT. All Global Commercial Rights Reserved.
          </div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-slate-400 cursor-pointer">Global Trade Privacy Standard</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Institutional Terms of Engagement</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Anti-Corruption Governance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
