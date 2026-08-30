import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  Compass, 
  Share2, 
  Target, 
  Network, 
  Scale, 
  FileCheck, 
  Briefcase, 
  TrendingUp, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight,
  Filter,
  Sparkles
} from 'lucide-react';
import { NavPage, ServiceItem } from '../types';
import { SERVICES_LIST } from '../data/servicesData';

interface ServicesPageProps {
  onNavigate: (page: NavPage) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenAssessment: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectService,
  onOpenAssessment
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredServices = SERVICES_LIST.filter(srv => {
    const matchesSearch = srv.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;
    if (filterCategory === 'all') return true;
    if (filterCategory === 'strategy' && ['01', '02', '09', '10'].includes(srv.number)) return true;
    if (filterCategory === 'commercial' && ['03', '04', '05', '08'].includes(srv.number)) return true;
    if (filterCategory === 'governance' && ['06', '07'].includes(srv.number)) return true;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Page Header */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5" />
          <span>INSTITUTIONAL PRACTICE SUITE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          The 10 Strategic Practices for <span className="gold-gradient-text">African Expansion</span>.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          Every service is engineered for measurable commercial outcomes, structured risk mitigation, and sustainable revenue repatriation across African markets.
        </p>

        {/* Filter and Search Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-y border-slate-800 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono-telemetry uppercase text-slate-500 mr-2 flex items-center space-x-1">
              <Filter className="w-3.5 h-3.5" />
              <span>CATEGORY:</span>
            </span>
            {[
              { id: 'all', label: 'All 10 Practices' },
              { id: 'strategy', label: 'Strategy & Viability' },
              { id: 'commercial', label: 'Commercial & Sales' },
              { id: 'governance', label: 'Regulatory & Trade Deals' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterCategory === cat.id
                    ? 'bg-amber-400 text-black font-semibold shadow-md shadow-amber-950/40'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search practices, KPIs, terms..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>
      </section>

      {/* 10 Services Numbered Detailed List */}
      <section className="mt-12 px-6 lg:px-12 max-w-7xl mx-auto space-y-8">
        {filteredServices.map((service) => (
          <div
            key={service.number}
            className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-[#0B1220] via-[#070C15] to-[#04070C] border border-slate-800 hover:border-amber-500/40 transition-all duration-300 shadow-xl space-y-6"
          >
            {/* Top Row: Number, Title, Tagline, Action */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-slate-800">
              <div className="flex items-start space-x-4">
                <span className="font-mono-telemetry text-3xl lg:text-4xl font-bold text-amber-400 bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/30 shrink-0">
                  {service.number}
                </span>
                <div>
                  <h3 className="text-xl lg:text-2xl font-serif font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-amber-200/90 font-medium mt-1">
                    {service.tagline}
                  </p>
                </div>
              </div>

              <button
                onClick={() => onSelectService(service)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors flex items-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer self-start lg:self-center shrink-0"
              >
                <span>Inspect Full Deliverables</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Middle Grid: Full Narrative & Core Deliverables */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Narrative */}
              <div className="lg:col-span-6 space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <p>{service.fullDescription}</p>
                <div className="p-3 rounded-lg bg-black/40 border border-slate-800 text-xs text-slate-400">
                  <strong className="text-amber-400 font-mono-telemetry uppercase">TARGET AUDIENCE:</strong> {service.targetAudience}
                </div>
              </div>

              {/* Deliverables List */}
              <div className="lg:col-span-6 space-y-2">
                <div className="text-[11px] font-mono-telemetry uppercase tracking-wider text-amber-400 font-semibold mb-1">
                  KEY INSTITUTIONAL DELIVERABLES:
                </div>
                {service.deliverables.map((deliv, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs flex items-start space-x-2.5 text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Timeline & Measurable KPIs */}
            <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
              <div className="flex items-center space-x-2 text-slate-400">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Estimated Timeframe: <strong className="text-white">{service.timeline}</strong></span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-slate-500 font-mono-telemetry text-[11px] uppercase mr-1">
                  BENCHMARK KPIS:
                </span>
                {service.kpis.map((kpi, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-300">
                    {kpi}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom Scoping CTA */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-[#0E1526] via-[#090F1C] to-[#04070C] border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Need a Tailored Multi-Practice Strategy?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              We bundle market research, regulatory clearances, distributor sourcing, and ongoing sales representation into a unified single-contract engagement.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-950/50 cursor-pointer flex items-center space-x-2"
            >
              <span>Request Practice Scoping RFP</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenAssessment}
              className="px-5 py-3 rounded-xl text-xs font-medium text-amber-300 bg-slate-900 border border-slate-700 hover:text-white transition-colors cursor-pointer"
            >
              Run Feasibility Tool
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
