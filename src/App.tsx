/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavPage, ServiceItem, AfricanMarket } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { GlobalMarketsPage } from './pages/GlobalMarketsPage';
import { BusinessModelPage } from './pages/BusinessModelPage';
import { SectorsPage } from './pages/SectorsPage';
import { ContactPage } from './pages/ContactPage';
import { MarketEntryAdvisorModal } from './components/MarketEntryAdvisorModal';
import { CountryDossierModal } from './components/CountryDossierModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ShieldCheck, PhoneCall, ArrowUp, Globe2 } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [isAssessmentOpen, setIsAssessmentOpen] = useState<boolean>(false);
  const [selectedMarketForDossier, setSelectedMarketForDossier] = useState<AfricanMarket | null>(null);
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<ServiceItem | null>(null);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Scroll to top upon page navigation
  const handleNavigate = (page: NavPage) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#05080E] text-slate-100 flex flex-col selection:bg-[#D4AF37] selection:text-[#05080E] font-sans antialiased">
      {/* Sovereign Luxury Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAssessment={() => setIsAssessmentOpen(true)}
      />

      {/* Main Multi-Page Route Render */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
            onSelectService={(service) => setSelectedServiceForDetail(service)}
            onSelectMarket={(market) => setSelectedMarketForDossier(market)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onSelectMarket={(market) => setSelectedMarketForDossier(market)}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={handleNavigate}
            onSelectService={(service) => setSelectedServiceForDetail(service)}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {currentPage === 'markets' && (
          <GlobalMarketsPage
            onNavigate={handleNavigate}
            onSelectMarket={(market) => setSelectedMarketForDossier(market)}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {currentPage === 'model' && (
          <BusinessModelPage
            onNavigate={handleNavigate}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {currentPage === 'sectors' && (
          <SectorsPage
            onNavigate={handleNavigate}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}
      </main>

      {/* Sovereign Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAssessment={() => setIsAssessmentOpen(true)}
      />

      {/* Floating Action Telemetry Bar (Quick Launch) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center space-x-2">
        <button
          onClick={() => setIsAssessmentOpen(true)}
          className="hidden sm:flex items-center space-x-2 px-4 py-2.5 rounded-full bg-[#080D18]/95 border border-amber-500/40 text-amber-300 text-xs font-semibold shadow-2xl backdrop-blur-md hover:bg-amber-500/20 hover:border-amber-400 transition-all cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-amber-400" />
          <span>Market Readiness Index</span>
        </button>

        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#0B1220] border border-amber-500/30 text-amber-400 hover:bg-amber-400 hover:text-black transition-all shadow-xl cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Global Interactive Modals */}
      <MarketEntryAdvisorModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        onNavigateToContact={() => handleNavigate('contact')}
      />

      <CountryDossierModal
        market={selectedMarketForDossier}
        onClose={() => setSelectedMarketForDossier(null)}
        onSelectServiceForMarket={(marketName) => {
          setSelectedMarketForDossier(null);
          handleNavigate('contact');
        }}
      />

      <ServiceDetailModal
        service={selectedServiceForDetail}
        onClose={() => setSelectedServiceForDetail(null)}
        onConsultationRequest={(srvTitle) => {
          setSelectedServiceForDetail(null);
          handleNavigate('contact');
        }}
      />
    </div>
  );
}
