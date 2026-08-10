import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ValuationModal } from './components/ValuationModal';
import { CookieBanner } from './components/CookieBanner';
import { FloatingActions } from './components/FloatingActions';
import { SitemapModal } from './components/SitemapModal';
import { LegalModal } from './components/LegalModal';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { AccessibilityWidget } from './components/AccessibilityWidget';

// Pages
import { Home } from './pages/Home';
import { AboutUs } from './pages/AboutUs';
import { Services } from './pages/Services';
import { Industries } from './pages/Industries';
import { WhyChooseUs } from './pages/WhyChooseUs';
import { OurTeam } from './pages/OurTeam';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [targetId, setTargetId] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isValuationModalOpen, setIsValuationModalOpen] = useState(false);
  const [isSitemapOpen, setIsSitemapOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms'>('privacy');

  const handleOpenLegalModal = (tab: 'privacy' | 'terms' = 'privacy') => {
    setLegalTab(tab);
    setIsLegalOpen(true);
  };

  // Parse URL hash for initial route routing if available (e.g. #services/asset-valuation)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const parts = hash.split('/');
        const route = parts[0] as PageRoute;
        const validRoutes: PageRoute[] = [
          'home', 'about', 'services', 'industries', 
          'why-us', 'team', 'contact'
        ];
        if (validRoutes.includes(route)) {
          setCurrentRoute(route);
          setTargetId(parts[1] || undefined);
        } else {
          setCurrentRoute('404');
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: PageRoute, target?: string) => {
    setCurrentRoute(route);
    setTargetId(target);
    const newHash = target ? `${route}/${target}` : route;
    if (window.location.hash !== `#${newHash}`) {
      window.location.hash = newHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentRoute) {
      case 'home':
        return (
          <Home
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
          />
        );
      case 'about':
        return (
          <AboutUs
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
          />
        );
      case 'services':
        return (
          <Services
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
            initialServiceId={targetId}
          />
        );
      case 'industries':
        return (
          <Industries
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
            initialIndustryId={targetId}
          />
        );
      case 'why-us':
        return (
          <WhyChooseUs
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
          />
        );
      case 'team':
        return (
          <OurTeam
            onNavigate={handleNavigate}
            onOpenValuationModal={() => setIsValuationModalOpen(true)}
          />
        );
      case 'contact':
        return (
          <Contact
            onNavigate={handleNavigate}
            initialOfficeId={targetId}
          />
        );
      default:
        return (
          <NotFound
            onNavigate={handleNavigate}
            onOpenSearch={() => setIsSearchOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#1E293B]">
      {/* Top Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Header Bar */}
      <Header
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenValuationModal={() => setIsValuationModalOpen(true)}
      />

      {/* Dynamic Page View Container */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenValuationModal={() => setIsValuationModalOpen(true)}
        onOpenSitemap={() => setIsSitemapOpen(true)}
        onOpenLegalModal={handleOpenLegalModal}
      />

      {/* Interactive Global Modals */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <ValuationModal
        isOpen={isValuationModalOpen}
        onClose={() => setIsValuationModalOpen(false)}
      />

      <SitemapModal
        isOpen={isSitemapOpen}
        onClose={() => setIsSitemapOpen(false)}
        onNavigate={handleNavigate}
      />

      <LegalModal
        isOpen={isLegalOpen}
        onClose={() => setIsLegalOpen(false)}
        defaultTab={legalTab}
      />

      {/* Cookie Banner */}
      <CookieBanner />

      {/* Accessibility Widget */}
      <AccessibilityWidget />

      {/* Floating Action Buttons */}
      <FloatingActions />
    </div>
  );
}
