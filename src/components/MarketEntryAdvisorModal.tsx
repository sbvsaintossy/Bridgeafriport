import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Building2, 
  Globe2, 
  TrendingUp, 
  FileText, 
  Clock, 
  AlertCircle,
  Download,
  Send
} from 'lucide-react';
import { ORIGIN_REGIONS, AFRICAN_MARKETS } from '../data/tradeNetworkData';
import { INDUSTRY_SECTORS } from '../data/sectorsData';

interface MarketEntryAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToContact: () => void;
}

export const MarketEntryAdvisorModal: React.FC<MarketEntryAdvisorModalProps> = ({
  isOpen,
  onClose,
  onNavigateToContact
}) => {
  const [step, setStep] = useState<number>(1);
  const [originRegion, setOriginRegion] = useState<string>('Asia');
  const [originCountry, setOriginCountry] = useState<string>('');
  const [sector, setSector] = useState<string>('fmcg');
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>(['Nigeria', 'Ghana']);
  const [annualRevenue, setAnnualRevenue] = useState<string>('$5M - $25M');
  const [productType, setProductType] = useState<string>('Finished Packaged Goods');
  const [hasExistingExports, setHasExistingExports] = useState<string>('Yes, exporting to other regions');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [leadInfo, setLeadInfo] = useState({
    name: '',
    company: '',
    email: '',
    phone: ''
  });

  if (!isOpen) return null;

  const toggleMarket = (marketName: string) => {
    if (selectedMarkets.includes(marketName)) {
      if (selectedMarkets.length > 1) {
        setSelectedMarkets(selectedMarkets.filter(m => m !== marketName));
      }
    } else {
      setSelectedMarkets([...selectedMarkets, marketName]);
    }
  };

  // Dynamic Feasibility & Readiness Scoring Engine
  const calculateScore = () => {
    let score = 75;
    if (selectedMarkets.includes('Nigeria')) score += 5;
    if (selectedMarkets.includes("Côte d'Ivoire") || selectedMarkets.includes('Senegal')) score += 4;
    if (annualRevenue === '$25M - $100M' || annualRevenue === '$100M+') score += 10;
    if (hasExistingExports.startsWith('Yes')) score += 6;
    return Math.min(98, score);
  };

  const getEstimatedTimeline = () => {
    if (sector === 'health') return '14 to 20 Weeks (Pharma CTD Dossier Filing)';
    if (sector === 'fmcg') return '8 to 12 Weeks (Lab Testing & Registration)';
    if (sector === 'energy' || sector === 'tech') return '6 to 10 Weeks (Type Approvals & Standards)';
    return '8 to 14 Weeks (Standard Regulatory & Distributor Setup)';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#090E1A] border border-amber-500/30 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-500/20 bg-[#05080E]/90">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-telemetry uppercase tracking-wider text-amber-400">
                INSTITUTIONAL MARKET ENTRY INTELLIGENCE
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                African Market Feasibility & Readiness Evaluation
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-Step Content Body */}
        <div className="p-6 overflow-y-auto flex-1 text-slate-200">
          {!isSubmitted ? (
            <div>
              {/* Step Progress Bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800 text-xs font-mono-telemetry">
                {[
                  { num: 1, label: 'Origin & Sector' },
                  { num: 2, label: 'Destination Hubs' },
                  { num: 3, label: 'Scale & Profile' },
                  { num: 4, label: 'Feasibility Report' }
                ].map((s) => (
                  <div 
                    key={s.num}
                    className={`flex items-center space-x-2 ${
                      step >= s.num ? 'text-amber-400' : 'text-slate-600'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      step === s.num 
                        ? 'bg-amber-400 text-black' 
                        : step > s.num 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                          : 'bg-slate-800 text-slate-500'
                    }`}>
                      {s.num}
                    </span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </div>
                ))}
              </div>

              {/* STEP 1: Origin & Industry Sector */}
              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-amber-400 mb-2">
                      1. Select Your Origin Continent / Manufacturing Base:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {ORIGIN_REGIONS.map((reg) => (
                        <button
                          key={reg.id}
                          type="button"
                          onClick={() => setOriginRegion(reg.name)}
                          className={`p-3 rounded-xl text-left border text-xs transition-all ${
                            originRegion === reg.name
                              ? 'bg-amber-500/20 border-amber-400 text-white shadow-sm'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          <div className="font-bold text-white">{reg.name}</div>
                          <div className="text-[10px] text-slate-400 truncate mt-0.5">{reg.cities.slice(0, 3).join(', ')}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-amber-400 mb-2">
                      2. Select Your Primary Industry Sector:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {INDUSTRY_SECTORS.map((sec) => (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => setSector(sec.id)}
                          className={`p-3 rounded-xl text-left border text-xs transition-all ${
                            sector === sec.id
                              ? 'bg-amber-500/20 border-amber-400 text-white shadow-sm'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          <div className="font-bold text-white">{sec.title}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 truncate">{sec.subtitle}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Target Destination African Markets */}
              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-mono-telemetry uppercase text-amber-400">
                        Select Target African Markets for Validation & Entry:
                      </label>
                      <span className="text-[11px] text-slate-400">{selectedMarkets.length} markets selected</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {AFRICAN_MARKETS.map((market) => {
                        const isSelected = selectedMarkets.includes(market.name);
                        return (
                          <button
                            key={market.id}
                            type="button"
                            onClick={() => toggleMarket(market.name)}
                            className={`p-3.5 rounded-xl text-left border text-xs transition-all flex items-start justify-between ${
                              isSelected
                                ? 'bg-amber-500/20 border-amber-400 text-white'
                                : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <div className="flex items-start space-x-3">
                              <span className="text-xl">{market.flag}</span>
                              <div>
                                <div className="font-bold text-white flex items-center space-x-1.5">
                                  <span>{market.name}</span>
                                  {market.status === 'Active Core' && (
                                    <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/30 text-amber-300 rounded">Core</span>
                                  )}
                                </div>
                                <div className="text-[10px] text-slate-400 mt-0.5">
                                  Pop: {market.population} • {market.commercialHub}
                                </div>
                                <div className="text-[10px] text-amber-300/80 mt-1">
                                  {market.distributorNetworkCount}
                                </div>
                              </div>
                            </div>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center mt-0.5 ${
                              isSelected ? 'border-amber-400 bg-amber-400 text-black' : 'border-slate-700'
                            }`}>
                              {isSelected && <CheckCircle2 className="w-3 h-3 text-black" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Company Scale & Commercial Profile */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-amber-400 mb-2">
                      Annual Company Revenue / Export Turn:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['<$2M (Emerging)', '$2M - $10M (Established)', '$10M - $50M (Corporate)', '$50M+ (Multinational)'].map((rev) => (
                        <button
                          key={rev}
                          type="button"
                          onClick={() => setAnnualRevenue(rev)}
                          className={`p-3 rounded-xl text-left border text-xs font-medium ${
                            annualRevenue === rev
                              ? 'bg-amber-500/20 border-amber-400 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {rev}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-telemetry uppercase text-amber-400 mb-2">
                      Current International Export Experience:
                    </label>
                    <div className="space-y-2">
                      {[
                        'Yes, actively exporting to multiple global continents',
                        'Yes, limited regional exports within home continent',
                        'No, domestic only — Africa is our premier global expansion move'
                      ].map((exp) => (
                        <button
                          key={exp}
                          type="button"
                          onClick={() => setHasExistingExports(exp)}
                          className={`w-full p-3 rounded-xl text-left border text-xs font-medium ${
                            hasExistingExports === exp
                              ? 'bg-amber-500/20 border-amber-400 text-white'
                              : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {exp}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Institutional Feasibility Brief & Delivery */}
              {step === 4 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  {/* Score Card */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-amber-950/40 via-[#0B1220] to-[#080C14] border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="text-[10px] font-mono-telemetry uppercase text-amber-400">
                        FEASIBILITY INDEX (CONFIDENTIAL)
                      </div>
                      <div className="text-2xl font-serif font-bold text-white mt-0.5">
                        High Commercial Viability
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        High distributor receptivity detected for {selectedMarkets.join(', ')} across the {originRegion} corridor.
                      </p>
                    </div>
                    <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-black/60 border border-amber-500/30 min-w-[110px]">
                      <span className="text-3xl font-bold text-amber-400 font-mono-telemetry">{calculateScore()}%</span>
                      <span className="text-[9px] uppercase tracking-wider text-slate-400">Readiness Score</span>
                    </div>
                  </div>

                  {/* Summary Metric Breakdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase">EST. TIMELINE</div>
                      <div className="font-semibold text-white mt-1">{getEstimatedTimeline()}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase">DISTRIBUTOR CHECKS</div>
                      <div className="font-semibold text-amber-300 mt-1">In-Person Distributor Verification</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                      <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase">OPERATING MODEL</div>
                      <div className="font-semibold text-emerald-400 mt-1">Zero Inventory Risk (Commission/Retainer)</div>
                    </div>
                  </div>

                  {/* Lead Generation Form to Dispatch Full Institutional Report */}
                  <form onSubmit={handleSubmit} className="p-4 rounded-xl bg-black/40 border border-slate-800 space-y-3">
                    <div className="text-xs font-serif font-bold text-white">
                      Receive the Full Institutional Market Entry Dossier & Schedule Senior Advisory Consultation:
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono-telemetry uppercase text-slate-400 mb-1">
                          Full Name & Executive Title *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadInfo.name}
                          onChange={(e) => setLeadInfo({ ...leadInfo, name: e.target.value })}
                          placeholder="e.g. Victor Henderson, VP International Sales"
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono-telemetry uppercase text-slate-400 mb-1">
                          Corporate Entity Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={leadInfo.company}
                          onChange={(e) => setLeadInfo({ ...leadInfo, company: e.target.value })}
                          placeholder="e.g. Apex Industrial Manufacturing Ltd"
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono-telemetry uppercase text-slate-400 mb-1">
                          Corporate Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={leadInfo.email}
                          onChange={(e) => setLeadInfo({ ...leadInfo, email: e.target.value })}
                          placeholder="executive@company.com"
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono-telemetry uppercase text-slate-400 mb-1">
                          Direct Telephone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          value={leadInfo.phone}
                          onChange={(e) => setLeadInfo({ ...leadInfo, phone: e.target.value })}
                          placeholder="+1 / +44 / +86 / +971"
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-3 rounded-lg text-xs font-bold text-black bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-amber-950/40 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Feasibility Assessment & Request Private Briefing</span>
                    </button>
                  </form>
                </div>
              )}

              {/* Footer Controls */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white bg-slate-900 border border-slate-800 flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : <div />}

                {step < 4 && (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="px-5 py-2.5 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-all flex items-center space-x-1.5 shadow-md shadow-amber-950/40 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Submission Confirmation Screen */
            <div className="py-8 px-4 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="max-w-md mx-auto">
                <div className="text-[10px] font-mono-telemetry uppercase tracking-wider text-amber-400">
                  MARKET ENTRY INTAKE RECORDED • DOSSIER DISPATCH INITIATED
                </div>
                <h3 className="text-xl font-serif font-bold text-white mt-1">
                  Thank You, {leadInfo.name || 'Executive Partner'}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Your institutional market readiness profile for <strong className="text-amber-300">{leadInfo.company || 'your firm'}</strong> targeting <strong className="text-white">{selectedMarkets.join(', ')}</strong> has been routed to our Senior Regional Managing Director.
                </p>
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-left text-xs text-slate-400 mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Priority Corridor:</span>
                    <strong className="text-amber-300">{originRegion} ➔ West Africa</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Estimated Validation Window:</span>
                    <strong className="text-white">{getEstimatedTimeline()}</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Target Hubs:</span>
                    <strong className="text-white">{selectedMarkets.join(', ')}</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToContact();
                  }}
                  className="px-5 py-2.5 rounded-lg text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 transition-colors shadow-md shadow-amber-950/50 cursor-pointer"
                >
                  Direct Executive Consultation
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-900 border border-slate-700 hover:text-white transition-colors cursor-pointer"
                >
                  Return to Overview
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
