import React, { useState } from 'react';
import { 
  Building2, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Package, 
  Cpu, 
  Sun, 
  HeartPulse, 
  Wrench, 
  Wheat,
  ArrowUpRight
} from 'lucide-react';
import { NavPage } from '../types';
import { INDUSTRY_SECTORS } from '../data/sectorsData';

interface SectorsPageProps {
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
}

export const SectorsPage: React.FC<SectorsPageProps> = ({
  onNavigate,
  onOpenAssessment
}) => {
  const [selectedSector, setSelectedSector] = useState<string>(INDUSTRY_SECTORS[0].id);

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'fmcg': return <Package className="w-5 h-5 text-amber-400" />;
      case 'industrial': return <Wrench className="w-5 h-5 text-amber-400" />;
      case 'health': return <HeartPulse className="w-5 h-5 text-amber-400" />;
      case 'energy': return <Sun className="w-5 h-5 text-amber-400" />;
      case 'tech': return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'agri': return <Wheat className="w-5 h-5 text-amber-400" />;
      default: return <Building2 className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Header */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Building2 className="w-3.5 h-3.5" />
          <span>KEY COMMERCIAL INDUSTRY SECTORS</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          High-Growth Sectors in <span className="gold-gradient-text">African Consumer & Industrial</span> Markets.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          We maintain audited distributor registries, specialized cold-chain infrastructure, and regulatory compliance pathways across Africa’s fastest expanding product verticals.
        </p>
      </section>

      {/* Sector Cards Showcase */}
      <section className="mt-16 px-6 lg:px-12 max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {INDUSTRY_SECTORS.map((sector) => (
            <div
              key={sector.id}
              className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#070C15] to-[#04070C] border border-slate-800 hover:border-amber-500/40 transition-all space-y-6 flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                      {getSectorIcon(sector.id)}
                    </div>
                    <div>
                      <h3 className="text-xl font-serif font-bold text-white">
                        {sector.title}
                      </h3>
                      <div className="text-xs text-amber-300 font-medium">
                        {sector.subtitle}
                      </div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-xs font-mono-telemetry font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {sector.growthRate}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {sector.description}
                </p>

                {/* High Demand Products */}
                <div>
                  <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                    HIGH-DEMAND PRODUCTS & CHANNELS:
                  </h4>
                  <div className="space-y-1.5">
                    {sector.highDemandProducts.map((p, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-black/40 border border-slate-800/80 text-xs text-slate-200 flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Regulatory Checklist */}
                <div>
                  <h4 className="text-[11px] font-mono-telemetry uppercase text-amber-400 mb-2">
                    REGULATORY BODIES & CLEARANCES:
                  </h4>
                  <div className="space-y-1.5">
                    {sector.keyRegulatoryChecklist.map((reg, idx) => (
                      <div key={idx} className="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80 text-xs text-slate-300 flex items-start space-x-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{reg}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="text-xs text-slate-400">
                  Target Hubs: <strong className="text-white">{sector.targetAfricanMarkets.slice(0, 3).join(', ')}</strong>
                </div>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer"
                >
                  <span>Inquire for {sector.title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-[#0C1322] via-[#080D18] to-[#05080E] border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif font-bold text-white">
              Do You Manufacture Goods in Another Specialized Sector?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We conduct custom market viability studies for defense equipment, aerospace components, specialized robotics, and bespoke industrial engineering.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-950/50 cursor-pointer flex items-center space-x-2 shrink-0"
          >
            <span>Request Custom Sector Audit</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
