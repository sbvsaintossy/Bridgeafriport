import React, { useState, useEffect } from 'react';
import { 
  Globe2, 
  Menu, 
  X, 
  ChevronRight, 
  Shield, 
  Clock, 
  ArrowUpRight, 
  Building2, 
  PhoneCall,
  Layers,
  MapPin
} from 'lucide-react';
import { NavPage } from '../types';

interface NavbarProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentPage, 
  onNavigate, 
  onOpenAssessment 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'FR' | 'ZH' | 'AR'>('EN');
  const [liveTime, setLiveTime] = useState({
    lagos: '',
    london: '',
    dubai: '',
    singapore: '',
    newyork: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const updateClocks = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = { 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: false 
      };
      
      setLiveTime({
        lagos: new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Africa/Lagos' }).format(now),
        london: new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Europe/London' }).format(now),
        dubai: new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Asia/Dubai' }).format(now),
        singapore: new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'Asia/Singapore' }).format(now),
        newyork: new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'America/New_York' }).format(now)
      });
    };

    updateClocks();
    const interval = setInterval(updateClocks, 10000);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks: { id: NavPage; label: string }[] = [
    { id: 'home', label: 'Overview' },
    { id: 'about', label: 'The Firm & Story' },
    { id: 'services', label: '10 Strategic Services' },
    { id: 'markets', label: 'Global Trade Network' },
    { id: 'model', label: 'Performance Model' },
    { id: 'sectors', label: 'Key Sectors' },
    { id: 'contact', label: 'Private Consultation' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Sovereign Institutional Telemetry Bar */}
      <div className="hidden lg:flex items-center justify-between px-8 py-1.5 bg-[#030509]/95 border-b border-amber-500/10 text-[11px] text-slate-400 font-mono-telemetry backdrop-blur-md">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 text-amber-400/90 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="tracking-wider uppercase">BRIDGEAFRIPORT GLOBAL CORRIDORS: ACTIVE</span>
          </div>
          <div className="h-3 w-px bg-slate-800" />
          <div className="flex items-center space-x-4 text-slate-400">
            <span className="flex items-center space-x-1.5">
              <span className="text-slate-500">LAGOS (HQ):</span>
              <span className="text-slate-200">{liveTime.lagos || '18:26'} GMT+1</span>
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center space-x-1.5">
              <span className="text-slate-500">LONDON:</span>
              <span className="text-slate-300">{liveTime.london || '17:26'}</span>
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center space-x-1.5">
              <span className="text-slate-500">DUBAI:</span>
              <span className="text-slate-300">{liveTime.dubai || '21:26'}</span>
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center space-x-1.5">
              <span className="text-slate-500">SINGAPORE:</span>
              <span className="text-slate-300">{liveTime.singapore || '01:26'}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-5">
          <div className="flex items-center space-x-2">
            <span className="text-slate-500">COVERAGE:</span>
            <span className="text-amber-400 font-semibold">6 NATIONS + PAN-AFRICA</span>
          </div>
          <div className="h-3 w-px bg-slate-800" />
          {/* Language Selector */}
          <div className="flex items-center space-x-1 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
            {(['EN', 'FR', 'ZH', 'AR'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLanguage(lang)}
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors ${
                  selectedLanguage === lang 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`px-6 lg:px-12 transition-all duration-300 ${
          isScrolled 
            ? 'py-3.5 bg-[#05080E]/95 backdrop-blur-xl border-b border-amber-500/20 shadow-2xl shadow-black/80' 
            : 'py-5 bg-gradient-to-b from-[#05080E]/90 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo & Sovereign Emblem */}
          <button 
            id="brand-logo-btn"
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3.5 text-left group cursor-pointer"
          >
            <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-[#1C2638] via-[#0B111D] to-[#04070C] p-0.5 border border-amber-500/40 shadow-lg shadow-amber-950/30 group-hover:border-amber-400 transition-colors">
              <div className="w-full h-full rounded-[6px] bg-[#070B14] flex items-center justify-center relative overflow-hidden">
                {/* Visual African Arch Geometric Motif */}
                <div className="absolute inset-0 bg-radial from-amber-500/10 to-transparent" />
                <div className="flex flex-col items-center justify-center">
                  <div className="w-4 h-1 bg-amber-400 rounded-full mb-0.5 shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                  <span className="font-display text-[15px] font-bold tracking-wider text-amber-300">BA</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="font-display text-lg lg:text-xl font-bold tracking-[0.18em] text-white group-hover:text-amber-300 transition-colors">
                  BRIDGEAFRIPORT
                </span>
              </div>
              <span className="text-[9.5px] uppercase tracking-[0.24em] text-amber-400/90 font-medium font-mono-telemetry">
                Global Markets • African Execution
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden xl:flex items-center space-x-1 bg-[#0A101C]/80 p-1.5 rounded-full border border-amber-500/20 backdrop-blur-md">
            {navLinks.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => onNavigate(link.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/10 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              id="nav-assessment-btn"
              onClick={onOpenAssessment}
              className="px-4 py-2.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 hover:border-amber-400 transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>Market Readiness Tool</span>
            </button>

            <button
              id="nav-consult-btn"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold text-[#05080E] bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] flex items-center space-x-2 cursor-pointer font-sans"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-lg bg-slate-900/80 border border-amber-500/20 text-slate-200 hover:text-amber-400"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-4 p-6 rounded-2xl bg-[#090E18]/98 border border-amber-500/30 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="space-y-2 mb-6">
              {navLinks.map((link) => {
                const active = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      onNavigate(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'text-slate-300 hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className={`w-4 h-4 ${active ? 'text-amber-400' : 'text-slate-600'}`} />
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3">
              <button
                onClick={() => {
                  onOpenAssessment();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center space-x-2"
              >
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Launch Market Readiness Assessment</span>
              </button>

              <button
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-xl text-xs font-bold text-[#05080E] bg-gradient-to-r from-amber-300 to-amber-500 flex items-center justify-center space-x-2 shadow-lg shadow-amber-950/50"
              >
                <span>Request Private Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
