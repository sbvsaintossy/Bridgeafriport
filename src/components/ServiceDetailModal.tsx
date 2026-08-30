import React from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  Target, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles,
  Layers,
  BarChart3
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onConsultationRequest: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onConsultationRequest
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-3xl rounded-2xl bg-[#090E1A] border border-amber-500/35 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-500/20 bg-[#05080E]/95">
          <div className="flex items-center space-x-3.5">
            <span className="font-mono-telemetry text-2xl font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/30">
              {service.number}
            </span>
            <div>
              <h3 className="text-lg lg:text-xl font-serif font-bold text-white tracking-wide">
                {service.title}
              </h3>
              <div className="text-xs text-amber-300/90 mt-0.5">
                {service.tagline}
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

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-200">
          {/* Executive Overview */}
          <div className="p-4 rounded-xl bg-black/40 border border-slate-800">
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-1.5 flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>EXECUTIVE PRACTICE OVERVIEW</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Deliverables */}
          <div>
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-2 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>CORE PRACTICE DELIVERABLES & OUTPUTS</span>
            </h4>
            <div className="space-y-2">
              {service.deliverables.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-3 rounded-lg bg-slate-900/70 border border-slate-800/90 text-xs flex items-start space-x-2.5 text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline & Measurable KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <Clock className="w-3 h-3 text-amber-400" />
                <span>ENGAGEMENT TIMEFRAME</span>
              </div>
              <div className="text-sm font-bold text-white mt-1">{service.timeline}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <div className="text-[10px] text-slate-500 font-mono-telemetry uppercase flex items-center space-x-1">
                <Target className="w-3 h-3 text-emerald-400" />
                <span>TARGET APPLICABILITY</span>
              </div>
              <div className="text-xs text-slate-300 mt-1">{service.targetAudience}</div>
            </div>
          </div>

          {/* Performance KPIs */}
          <div>
            <h4 className="text-xs font-mono-telemetry uppercase text-amber-400 mb-2 flex items-center space-x-1.5">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>BENCHMARK SUCCESS METRICS (KPIS)</span>
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.kpis.map((kpi, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-medium"
                >
                  {kpi}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTA */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-[#0A101C] to-transparent border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-serif font-bold text-white">
                Engage Bridgeafriport for {service.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Structured under our performance-aligned advisory and commission framework.
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onConsultationRequest(service.title);
              }}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold text-black bg-gradient-to-r from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all flex items-center space-x-1.5 shadow-md shadow-amber-950/50 cursor-pointer shrink-0"
            >
              <span>Schedule Scoping Session</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
