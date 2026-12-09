import React, { useState, useEffect } from 'react';
import { Phone, Mail, Search, ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../types';
import { MegaMenu } from './MegaMenu';
import { Logo } from './Logo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenSearch: () => void;
  onOpenValuationModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenSearch,
  onOpenValuationModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const [showAboutMenu, setShowAboutMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const aboutSubItems: { label: string; route: PageRoute }[] = [
    { label: 'About Amor Valuers', route: 'about' },
    { label: 'Industries We Serve', route: 'industries' },
    { label: 'Why Choose Us', route: 'why-us' },
    { label: 'Our Team', route: 'team' }
  ];

  const isAboutSectionActive =
    currentRoute === 'about' ||
    currentRoute === 'industries' ||
    currentRoute === 'why-us' ||
    currentRoute === 'team';

  return (
    <header className="sticky top-0 z-40 w-full bg-white/75 backdrop-blur-lg backdrop-saturate-150 shadow-sm transition-all">
      {/* Slim Top Utility Contact Bar in Brand Blue/Teal */}
      <div className="bg-[#054457]/92 backdrop-blur-md text-white text-xs sm:text-sm hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-1.5 flex justify-between items-center">
          <div className="flex items-center gap-6 text-slate-200">
            <a href="tel:0710157145" className="inline-flex items-center gap-1.5 hover:text-[#C68B0A] transition-colors whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#C68B0A]" />
              <span className="font-medium text-white">0710 157 145</span>
              <span className="text-slate-400">/</span>
              <span>0711 587 775</span>
            </a>
            <a href="mailto:amorvaluersltd@gmail.com" className="inline-flex items-center gap-1.5 hover:text-[#C68B0A] transition-colors whitespace-nowrap">
              <Mail className="w-3.5 h-3.5 text-[#C68B0A]" />
              <span>amorvaluersltd@gmail.com</span>
            </a>
          </div>

          <div className="text-slate-200 whitespace-nowrap">
            Nairobi · Kisumu · Eldoret · Mombasa
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={`transition-all ${isScrolled ? 'py-1.5' : 'py-2.5'}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between gap-6">
          {/* Larger Brand Logo matching Footer */}
          <button
            onClick={() => {
              onNavigate('home');
              setShowMegaMenu(false);
              setShowAboutMenu(false);
            }}
            className="text-left focus:outline-none shrink-0"
            aria-label="Amor Valuers Limited Home"
          >
            <Logo size={isScrolled ? 'md' : 'lg'} />
          </button>

          {/* Desktop Navigation Links: Strictly Home, About Us, Services, Contact Us */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            <button
              onClick={() => {
                onNavigate('home');
                setShowMegaMenu(false);
                setShowAboutMenu(false);
              }}
              className={`py-2 text-base font-medium transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'home'
                  ? 'text-[#054457] font-semibold'
                  : 'text-slate-700 hover:text-[#C68B0A]'
              }`}
            >
              Home
            </button>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setShowAboutMenu(true);
                setShowMegaMenu(false);
              }}
              onMouseLeave={() => setShowAboutMenu(false)}
            >
              <button
                onClick={() => {
                  onNavigate('about');
                  setShowAboutMenu(false);
                }}
                aria-expanded={showAboutMenu}
                className={`py-2 text-base font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  isAboutSectionActive
                    ? 'text-[#054457] font-semibold'
                    : 'text-slate-700 hover:text-[#C68B0A]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showAboutMenu ? 'rotate-180' : ''}`} />
              </button>

              {showAboutMenu && (
                <div className="absolute left-0 top-full pt-1 w-56 z-50">
                  <div className="bg-white/90 backdrop-blur-lg shadow-lg py-2 rounded-md">
                    {aboutSubItems.map((sub) => (
                      <button
                        key={sub.route}
                        onClick={() => {
                          onNavigate(sub.route);
                          setShowAboutMenu(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                          currentRoute === sub.route
                            ? 'text-[#054457] bg-slate-50 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#054457]'
                        }`}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services MegaMenu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => {
                setShowMegaMenu(true);
                setShowAboutMenu(false);
              }}
            >
              <button
                onClick={() => {
                  onNavigate('services');
                  setShowMegaMenu(false);
                }}
                aria-expanded={showMegaMenu}
                className={`py-2 text-base font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  currentRoute === 'services'
                    ? 'text-[#054457] font-semibold'
                    : 'text-slate-700 hover:text-[#C68B0A]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showMegaMenu ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => {
                onNavigate('contact');
                setShowMegaMenu(false);
                setShowAboutMenu(false);
              }}
              className={`py-2 text-base font-medium transition-colors whitespace-nowrap shrink-0 ${
                currentRoute === 'contact'
                  ? 'text-[#054457] font-semibold'
                  : 'text-slate-700 hover:text-[#C68B0A]'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenSearch}
              className="p-2 text-slate-600 hover:text-[#054457] hover:bg-slate-100 rounded-md transition-colors"
              title="Search Site"
              aria-label="Search Site"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenValuationModal}
              className="hidden sm:inline-flex items-center px-3.5 py-2 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Get Valuation
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-800 hover:bg-slate-100 rounded-md transition-colors"
              title="Toggle Menu"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Services Mega Menu Dropdown */}
      {showMegaMenu && (
        <div onMouseLeave={() => setShowMegaMenu(false)}>
          <MegaMenu
            onNavigate={onNavigate}
            onClose={() => setShowMegaMenu(false)}
          />
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-lg text-slate-800 animate-fade-in px-4 py-4 space-y-2 shadow-lg">
          <button
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 text-base font-medium rounded-md ${
              currentRoute === 'home' ? 'bg-slate-100 text-[#054457] font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          <div>
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className={`w-full text-left px-3 py-2.5 text-base font-medium rounded-md flex items-center justify-between ${
                isAboutSectionActive ? 'bg-slate-100 text-[#054457] font-semibold' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>About Us</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 mt-1 space-y-1 ml-3">
                {aboutSubItems.map((sub) => (
                  <button
                    key={sub.route}
                    onClick={() => {
                      onNavigate(sub.route);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm font-medium rounded-md ${
                      currentRoute === sub.route ? 'text-[#054457] font-semibold bg-slate-50' : 'text-slate-600 hover:text-[#054457]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => {
              onNavigate('services');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 text-base font-medium rounded-md ${
              currentRoute === 'services' ? 'bg-slate-100 text-[#054457] font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Services
          </button>

          <button
            onClick={() => {
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 text-base font-medium rounded-md ${
              currentRoute === 'contact' ? 'bg-slate-100 text-[#054457] font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Contact Us
          </button>

          <div className="pt-3 space-y-2">
            <button
              onClick={() => {
                onOpenValuationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md transition-colors"
            >
              Get Valuation
            </button>

            <div className="flex justify-between text-xs text-slate-600 pt-1">
              <a href="tel:0710157145" className="text-[#054457] font-medium">0710 157 145</a>
              <a href="tel:0711587775" className="text-[#054457] font-medium">0711 587 775</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
