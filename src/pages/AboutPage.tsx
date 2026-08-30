import React from 'react';
import { 
  Shield, 
  Globe2, 
  Building2, 
  Users, 
  Scale, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  FileCheck, 
  Award, 
  Sparkles,
  Lock,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { NavPage, AfricanMarket } from '../types';
import { AFRICAN_MARKETS } from '../data/tradeNetworkData';
import { ADVISORY_LEADERSHIP, OPERATING_TENETS } from '../data/leadershipData';

interface AboutPageProps {
  onNavigate: (page: NavPage) => void;
  onSelectMarket: (market: AfricanMarket) => void;
  onOpenAssessment: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onSelectMarket,
  onOpenAssessment
}) => {
  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Top Banner / Hero */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          <span>THE BRIDGEAFRIPORT MANDATE & STORY</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          Building Commercial Bridges Between <span className="gold-gradient-text">Africa</span> and the World.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          Bridgeafriport was established to eliminate the friction, opacity, and counterparty risk that historically prevented world-class manufacturers, exporters, and investors from succeeding across African markets.
        </p>
      </section>

      {/* THE BRIDGEAFRIPORT STORY & CORE ESSENCE */}
      <section className="mt-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
              The Story of Bridgeafriport
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>
                Africa is experiencing the fastest urban and demographic growth on earth, with over 1.4 billion consumers and an industrial modernization wave accelerating under the African Continental Free Trade Area (AfCFTA). Yet for foreign manufacturers in Asia, Europe, the Americas, and the Middle East, entering African markets has often meant navigating informal brokers, fragmented wholesale channels, complex regulatory authorities, and foreign exchange volatility.
              </p>
              <p>
                Bridgeafriport was engineered to be the definitive institutional bridge. We are not a passive directory or an unverified broker; we operate as an active, in-market commercial extension for global brands.
              </p>
              <p>
                By combining verified local distributor syndicates, deep regulatory expertise (NAFDAC, FDA Ghana, SONCAP, UEMOA), and dedicated in-country sales representation, we enable international businesses to enter, test, promote, and scale with institutional certainty and zero inventory holding risk.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-amber-500/20 text-xs text-slate-300">
              <div className="text-amber-400 font-mono-telemetry uppercase text-[10px] mb-1 font-bold">
                OUR SOVEREIGN MISSION
              </div>
              "To make African market expansion more accessible, transparent, and profitable for companies worldwide through local expertise, verified networks, and performance-driven partnerships."
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="luxury-card p-6 rounded-2xl border border-amber-500/30 space-y-5">
              <div className="text-xs font-mono-telemetry uppercase text-amber-400 tracking-wider font-bold">
                DISTINCT MARKET POSITIONING
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                What Bridgeafriport Is — And What It Is Not
              </h3>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-black/50 border border-red-500/20">
                  <div className="text-red-400 font-bold text-[11px] mb-0.5">NOT A FREIGHT OR LOGISTICS COMPANY</div>
                  <p className="text-slate-400 text-[11px]">We do not own cargo ships or manage freight forwarding. We orchestrate commercial distribution channels and buyer demand.</p>
                </div>

                <div className="p-3 rounded-xl bg-black/50 border border-red-500/20">
                  <div className="text-red-400 font-bold text-[11px] mb-0.5">NOT A TRADING COMPANY OR INVENTORY HOLDER</div>
                  <p className="text-slate-400 text-[11px]">We do not purchase, warehouse, or speculate on inventory. Clients retain ownership until direct distributor sale.</p>
                </div>

                <div className="p-3 rounded-xl bg-black/50 border border-emerald-500/30">
                  <div className="text-emerald-400 font-bold text-[11px] mb-0.5">A STRATEGIC MARKET-ENTRY & SALES AGENCY</div>
                  <p className="text-slate-300 text-[11px]">We act as your dedicated commercial director, distributor network architect, and regulatory navigator on the ground.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CORE OPERATING TENETS */}
      <section className="mt-20 py-16 bg-[#04070C] border-y border-amber-500/15 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              OPERATING PHILOSOPHY
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">
              The Four Pillars of Institutional Trust
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {OPERATING_TENETS.map((tenet) => (
              <div
                key={tenet.number}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0A111E] to-[#060911] border border-slate-800 hover:border-amber-500/40 transition-colors space-y-3"
              >
                <span className="text-2xl font-mono-telemetry font-bold text-amber-400">
                  {tenet.number}
                </span>
                <h3 className="text-base font-serif font-bold text-white">
                  {tenet.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {tenet.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE 6 COVERED COUNTRIES & PAN-AFRICAN ROADMAP */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              GEOGRAPHIC SCOPE
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">
              6 Active Core Countries in West Africa
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Deep, verified commercial distribution presence across West Africa’s most strategic economic hubs.
            </p>
          </div>

          <div className="text-xs text-slate-400 font-mono-telemetry bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 self-start md:self-auto">
            ALL CORRIDORS FULLY COMPLIANT WITH ECOWAS & AfCFTA
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AFRICAN_MARKETS.filter(m => m.status === 'Active Core').map((market) => (
            <div
              key={market.id}
              onClick={() => onSelectMarket(market)}
              className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer group space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{market.flag}</span>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-white group-hover:text-amber-300 transition-colors">
                      {market.name}
                    </h3>
                    <div className="text-[11px] text-slate-400 font-mono-telemetry">
                      Hub: {market.commercialHub}
                    </div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono-telemetry">
                  ACTIVE
                </span>
              </div>

              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                {market.overview}
              </p>

              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>Consumer Scale:</span>
                  <strong className="text-white">{market.population}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Regulatory Body:</span>
                  <strong className="text-amber-300 truncate max-w-[170px]">{market.regulatoryBodies[0]}</strong>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-semibold text-amber-400">
                <span>Inspect Country Dossier</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Pan-African Expanding Roadmap Statement */}
        <div className="p-6 rounded-2xl bg-[#090F1C] border border-amber-500/30 space-y-3">
          <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
            CONTINUOUS PAN-AFRICAN EXPANSION
          </div>
          <h3 className="text-lg font-serif font-bold text-white">
            Expansion Beyond West Africa
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Bridgeafriport is continuously expanding its verified distribution pipelines into East Africa (Kenya, Tanzania, Rwanda), Southern Africa (South Africa, Zambia), and North Africa (Egypt, Morocco). Our institutional goal is complete coverage across all 54 African Union member states under the African Continental Free Trade Area (AfCFTA) framework.
          </p>
        </div>
      </section>

      {/* ADVISORY LEADERSHIP & IN-MARKET DIRECTORS */}
      <section className="mt-20 py-16 bg-[#04070C] border-y border-amber-500/15 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              IN-MARKET EXECUTIVE STEWARDSHIP
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">
              Senior Leadership & Advisory Council
            </h2>
            <p className="text-xs text-slate-400">
              Decades of experience in cross-border trade finance, regulatory compliance, and commercial distributor networks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVISORY_LEADERSHIP.map((leader, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0A111F] to-[#060911] border border-slate-800 space-y-4"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold font-serif text-lg">
                  {leader.name.split(' ')[1] ? leader.name.split(' ')[1][0] : 'B'}
                </div>

                <div>
                  <h3 className="text-base font-serif font-bold text-white">
                    {leader.name}
                  </h3>
                  <div className="text-xs text-amber-300 font-medium mt-0.5">
                    {leader.role}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono-telemetry mt-1">
                    Location: {leader.location}
                  </div>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {leader.bio}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800">
                  {leader.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] text-slate-400 font-mono-telemetry">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-[#0C1322] via-[#080D18] to-[#05080E] border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif font-bold text-white">
              Connect With Our Regional Managing Directors
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Discuss your expansion goals, target African countries, and distributor requirements under strict corporate non-disclosure agreements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-950/50 cursor-pointer flex items-center space-x-2"
            >
              <span>Schedule Scoping Session</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenAssessment}
              className="px-5 py-3 rounded-xl text-xs font-medium text-amber-300 bg-slate-900 border border-slate-700 hover:text-white transition-colors cursor-pointer"
            >
              Market Readiness Tool
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
