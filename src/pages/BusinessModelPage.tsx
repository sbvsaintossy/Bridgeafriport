import React from 'react';
import { 
  Scale, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  TrendingUp, 
  Coins, 
  FileCheck, 
  Building2, 
  Layers,
  ArrowUpRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { NavPage } from '../types';

interface BusinessModelPageProps {
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
}

export const BusinessModelPage: React.FC<BusinessModelPageProps> = ({
  onNavigate,
  onOpenAssessment
}) => {
  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Hero Header */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Scale className="w-3.5 h-3.5" />
          <span>PERFORMANCE-ALIGNED COMMERCIAL MODEL</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          Zero Inventory Risk. <br />
          <span className="gold-gradient-text">Complete Alignment</span> of Commercial Interests.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          Bridgeafriport does not buy, warehouse, or hold inventory. We operate on a performance-driven structure built on milestone retainers, performance commissions, and verified commercial growth.
        </p>
      </section>

      {/* COMPARISON MATRIX: TRADITIONAL BROKER VS BRIDGEAFRIPORT */}
      <section className="mt-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="luxury-card p-6 lg:p-8 rounded-2xl border border-amber-500/30 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
              THE COMMERCIAL SHIFT
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              Why Global Multinationals Reject Traditional Trading Intermediaries
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-mono-telemetry text-[11px] uppercase">
                  <th className="py-3 px-4">Strategic Dimension</th>
                  <th className="py-3 px-4 text-red-400">Traditional Trading Co. / Speculative Broker</th>
                  <th className="py-3 px-4 text-amber-400">Bridgeafriport Performance Agency</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Inventory Ownership</td>
                  <td className="py-4 px-4 text-slate-400">Demands steep price discounts; client loses control over resale pricing and brand equity.</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">Client maintains 100% title ownership until direct sale to vetted solvent distributors.</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Channel Transparency</td>
                  <td className="py-4 px-4 text-slate-400">Opaque; hides final buyer contacts, margins, and customer data to prevent disintermediation.</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">100% transparent open-book contracts directly between foreign manufacturer and local buyer.</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Economic Incentives</td>
                  <td className="py-4 px-4 text-slate-400">One-off arbitrage margin; no interest in long-term brand building or warranty support.</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">Compensated by success commission and retainers; economically incentivized for ongoing volume.</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">Regulatory & Legal Shield</td>
                  <td className="py-4 px-4 text-slate-400">Informal clearance shortcuts exposing foreign brands to confiscation, FCPA and anti-bribery liabilities.</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">Full institutional compliance with NAFDAC, FDA Ghana, SONCAP, and international trade law.</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 font-bold text-white">In-Country Sales Force</td>
                  <td className="py-4 px-4 text-slate-400">None; dependent on third-party middle-men with no brand loyalty.</td>
                  <td className="py-4 px-4 text-emerald-400 font-semibold">Dedicated on-the-ground Country Commercial Directors representing your brand full-time.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* THE 3-PHASE COMMERCIAL ROADMAP */}
      <section className="mt-20 py-16 bg-[#04070C] border-y border-amber-500/15 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="text-xs font-mono-telemetry uppercase tracking-widest text-amber-400">
              ENGAGEMENT ARCHITECTURE
            </div>
            <h2 className="text-3xl font-serif font-bold text-white">
              The 3-Phase Client Expansion Journey
            </h2>
            <p className="text-xs text-slate-400">
              A disciplined, risk-managed progression from market validation to multi-country scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* PHASE 1 */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0B1220] to-[#060911] border border-amber-500/30 space-y-4 relative">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono-telemetry font-bold text-amber-400 uppercase">
                  PHASE I (WEEKS 1–6)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono-telemetry">
                  FEASIBILITY & SHIELD
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-white">
                Market Research, Product Validation & Regulatory Filing
              </h3>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>On-the-ground distributor sampling & pricing elasticity audit.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Regulatory dossier preparation (NAFDAC, FDA Ghana, SONCAP).</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Go-to-market commercial structuring & tariff optimization.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-mono-telemetry">
                Model: Fixed Advisory Retainer Milestone
              </div>
            </div>

            {/* PHASE 2 */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0B1220] to-[#060911] border border-amber-500/30 space-y-4 relative">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono-telemetry font-bold text-amber-400 uppercase">
                  PHASE II (WEEKS 7–16)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono-telemetry">
                  CONTRACTING & LAUNCH
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-white">
                Distributor Vetting, Contract Negotiations & First Orders
              </h3>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Financial solvent distributor audits & warehouse inspections.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Structured minimum order commitments & bank LC guarantees.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Initial trade buyer roadshows & digital promotional blast.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-mono-telemetry">
                Model: Setup Milestone + Success Commission
              </div>
            </div>

            {/* PHASE 3 */}
            <div className="p-6 rounded-2xl bg-gradient-to-b from-[#0B1220] to-[#060911] border border-amber-500/30 space-y-4 relative">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-xs font-mono-telemetry font-bold text-amber-400 uppercase">
                  PHASE III (MONTH 4 ONWARD)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 font-mono-telemetry">
                  SCALE & DOMINANCE
                </span>
              </div>

              <h3 className="text-lg font-serif font-bold text-white">
                Dedicated Sales Representation & Multi-Country Expansion
              </h3>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Dedicated in-market Country Commercial Director oversight.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Monthly distributor sell-through audits & retail stock tracking.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span>Cross-border expansion into neighboring ECOWAS/AfCFTA markets.</span>
                </li>
              </ul>

              <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-mono-telemetry">
                Model: Monthly Commercial Retainer + Volume Commission
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="mt-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="p-8 lg:p-12 rounded-2xl bg-gradient-to-r from-[#0C1322] via-[#080D18] to-[#05080E] border border-amber-500/30 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif font-bold text-white">
              Structure a Performance-Aligned Engagement
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Learn how our retainer and commission terms match your volume expectations and protect your gross margins.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-950/50 cursor-pointer flex items-center space-x-2"
            >
              <span>Schedule Commercial Scoping</span>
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
