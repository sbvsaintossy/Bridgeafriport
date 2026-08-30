import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  Globe2, 
  Clock, 
  Calendar, 
  Lock,
  ArrowRight,
  Building2,
  FileText
} from 'lucide-react';
import { NavPage, ConsultationRequest } from '../types';
import { AFRICAN_MARKETS, ORIGIN_REGIONS } from '../data/tradeNetworkData';
import { SERVICES_LIST } from '../data/servicesData';
import { INDUSTRY_SECTORS } from '../data/sectorsData';

interface ContactPageProps {
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenAssessment
}) => {
  const [formData, setFormData] = useState<ConsultationRequest>({
    fullName: '',
    companyName: '',
    workEmail: '',
    phone: '',
    originCountry: '',
    originRegion: 'Asia',
    industrySector: 'fmcg',
    annualRevenue: '$5M - $25M',
    targetAfricanMarkets: ['Nigeria', 'Ghana'],
    servicesRequired: ['01 — Market Research & Product Validation', '05 — Distributor Sourcing'],
    productSummary: '',
    estimatedLaunchTimeline: 'Within 90 Days',
    preferredConsultationDate: ''
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  const toggleMarket = (marketName: string) => {
    if (formData.targetAfricanMarkets.includes(marketName)) {
      if (formData.targetAfricanMarkets.length > 1) {
        setFormData({
          ...formData,
          targetAfricanMarkets: formData.targetAfricanMarkets.filter(m => m !== marketName)
        });
      }
    } else {
      setFormData({
        ...formData,
        targetAfricanMarkets: [...formData.targetAfricanMarkets, marketName]
      });
    }
  };

  const toggleService = (srvTitle: string) => {
    if (formData.servicesRequired.includes(srvTitle)) {
      if (formData.servicesRequired.length > 1) {
        setFormData({
          ...formData,
          servicesRequired: formData.servicesRequired.filter(s => s !== srvTitle)
        });
      }
    } else {
      setFormData({
        ...formData,
        servicesRequired: [...formData.servicesRequired, srvTitle]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 selection:bg-[#D4AF37] selection:text-black pt-32 pb-24">
      {/* Page Header */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono-telemetry uppercase tracking-widest">
          <Mail className="w-3.5 h-3.5" />
          <span>INSTITUTIONAL PRIVATE CONSULTATION</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
          Schedule a Private <span className="gold-gradient-text">Executive Consultation</span>.
        </h1>

        <p className="text-base lg:text-lg text-slate-300 font-light leading-relaxed max-w-3xl">
          Engage directly with our Senior Regional Managing Directors in Lagos, Accra, Abidjan, London, or Dubai to evaluate market entry feasibility, distributor demand, and regulatory timelines.
        </p>
      </section>

      {/* Main Intake Form & Global Hubs Grid */}
      <section className="mt-12 px-6 lg:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Form Column */}
        <div className="lg:col-span-7">
          <div className="luxury-card p-6 lg:p-8 rounded-2xl border border-amber-500/30 space-y-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <h3 className="text-lg font-serif font-bold text-white">
                    Market Entry Intake & Advisory Scoping Form
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Strict non-disclosure confidentiality guaranteed under international corporate trade standards.
                  </p>
                </div>

                {/* Name & Title */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Full Name & Executive Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Marcus Vance, Managing Director"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Company / Enterprise Entity *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Zenith Industrial Global Corp"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      placeholder="vance@zenithglobal.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Phone / WhatsApp (With Country Code) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 20 7946 0912 / +86 138..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Origin Continent & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Manufacturing / Origin Continent *
                    </label>
                    <select
                      value={formData.originRegion}
                      onChange={(e) => setFormData({ ...formData, originRegion: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      {ORIGIN_REGIONS.map(r => (
                        <option key={r.id} value={r.name}>{r.name} ({r.code})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Country of Origin / Headquarters *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.originCountry}
                      onChange={(e) => setFormData({ ...formData, originCountry: e.target.value })}
                      placeholder="e.g. Germany / China / United States / UAE"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* Sector & Revenue */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Industry Sector Vertical *
                    </label>
                    <select
                      value={formData.industrySector}
                      onChange={(e) => setFormData({ ...formData, industrySector: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      {INDUSTRY_SECTORS.map(s => (
                        <option key={s.id} value={s.id}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                      Annual Company Revenue *
                    </label>
                    <select
                      value={formData.annualRevenue}
                      onChange={(e) => setFormData({ ...formData, annualRevenue: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                    >
                      <option value="<$2M">Under $2 Million (Emerging Exporter)</option>
                      <option value="$2M - $10M">$2M to $10M (Established)</option>
                      <option value="$10M - $50M">$10M to $50M (Corporate Manufacturer)</option>
                      <option value="$50M+">$50M+ (Global Enterprise / Multinational)</option>
                    </select>
                  </div>
                </div>

                {/* Target African Markets Multi-Select */}
                <div>
                  <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1.5">
                    Target African Markets of Priority (Select All Applicable) *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {AFRICAN_MARKETS.map((m) => {
                      const isSelected = formData.targetAfricanMarkets.includes(m.name);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => toggleMarket(m.name)}
                          className={`p-2.5 rounded-lg border text-xs flex items-center justify-between transition-all ${
                            isSelected
                              ? 'bg-amber-500/20 border-amber-400 text-white font-medium'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center space-x-1.5 truncate">
                            <span>{m.flag}</span>
                            <span className="truncate">{m.name}</span>
                          </span>
                          {isSelected && <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Product Summary */}
                <div>
                  <label className="block text-[10px] font-mono-telemetry uppercase text-amber-400 mb-1">
                    Product / Commodity Line & African Expansion Objectives *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.productSummary}
                    onChange={(e) => setFormData({ ...formData, productSummary: e.target.value })}
                    placeholder="Describe your product specifications, current export volume, target distributor profile, and desired timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-amber-950/50 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Institutional Market Entry Scoping Request</span>
                </button>

                <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-500 font-mono-telemetry">
                  <Lock className="w-3 h-3 text-amber-400" />
                  <span>256-BIT ENCRYPTED • ZERO THIRD-PARTY SHARING • NON-DISCLOSURE BOUND</span>
                </div>
              </form>
            ) : (
              /* Success Confirmation */
              <div className="py-10 text-center space-y-4 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <h3 className="text-2xl font-serif font-bold text-white">
                  Consultation Request Received
                </h3>

                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-amber-300">{formData.fullName}</strong>. Your corporate market entry profile for <strong className="text-white">{formData.companyName}</strong> targeting <strong className="text-white">{formData.targetAfricanMarkets.join(', ')}</strong> has been encrypted and routed directly to our Regional Managing Director.
                </p>

                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-left text-xs max-w-md mx-auto space-y-1.5 font-mono-telemetry">
                  <div className="flex justify-between text-slate-400">
                    <span>Reference Code:</span>
                    <strong className="text-amber-400">BA-EXP-{Math.floor(100000 + Math.random() * 900000)}</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Target Corridors:</span>
                    <strong className="text-white">{formData.targetAfricanMarkets.join(', ')}</strong>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Expected Response:</span>
                    <strong className="text-emerald-400">Within 24 Business Hours</strong>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-lg text-xs font-semibold text-slate-300 bg-slate-900 border border-slate-700 hover:text-white transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Global Office Desks & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          {/* Executive Desks */}
          <div className="luxury-card p-6 rounded-2xl border border-amber-500/30 space-y-4">
            <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
              GLOBAL OPERATIONAL HUBS & LIAISONS
            </div>

            <div className="space-y-3">
              {[
                {
                  city: 'Lagos, Nigeria (HQ & West Africa Hub)',
                  address: 'Victoria Island & Lekki Free Zone Commercial Corridors',
                  desk: 'West Africa Managing Directorship',
                  time: 'GMT+1 (West Africa Time)'
                },
                {
                  city: 'Accra, Ghana (Regional Office)',
                  address: 'Airport Residential Area & Tema Port Liaison Office',
                  desk: 'AfCFTA & Anglophone Trade Desk',
                  time: 'GMT+0 (Greenwich Mean Time)'
                },
                {
                  city: 'Abidjan, Côte d’Ivoire (Francophone Hub)',
                  address: 'Le Plateau Financial Center & Autonomous Port Office',
                  desk: 'UEMOA Regional Coordination Desk',
                  time: 'GMT+0 (Universal Time)'
                },
                {
                  city: 'Dakar, Senegal (Atlantic Gateway)',
                  address: 'Diamniadio Industrial Park & Port Complex',
                  desk: 'Atlantic Maritime Trade Desk',
                  time: 'GMT+0'
                },
                {
                  city: 'London, United Kingdom (European Liaison)',
                  address: 'City of London Financial & Institutional Partner Liaison',
                  desk: 'European Corporate Relations',
                  time: 'GMT+0 / BST'
                },
                {
                  city: 'Dubai, UAE (Middle East & Asia Liaison)',
                  address: 'Dubai International Financial Centre (DIFC)',
                  desk: 'Gulf & Asian Commercial Alliances',
                  time: 'GMT+4 (Gulf Standard Time)'
                }
              ].map((office, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-black/40 border border-slate-800 space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-serif font-bold text-white">{office.city}</span>
                    <span className="text-[10px] text-amber-400 font-mono-telemetry">{office.time}</span>
                  </div>
                  <div className="text-[11px] text-slate-300">{office.desk}</div>
                  <div className="text-[10px] text-slate-500 font-mono-telemetry">{office.address}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Electronic Dispatch & Hotline */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0B1220] to-[#060911] border border-slate-800 space-y-4">
            <div className="text-xs font-mono-telemetry uppercase text-amber-400 font-bold">
              DIRECT EXECUTIVE CHANNELS
            </div>

            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-500 font-mono-telemetry">EXECUTIVE DISPATCH</div>
                  <div className="font-semibold text-white font-mono-telemetry">advisory@bridgeafriport.com</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <Globe2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-[10px] text-slate-500 font-mono-telemetry">INSTITUTIONAL PORTAL</div>
                  <div className="font-semibold text-white font-mono-telemetry">www.bridgeafriport.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
