import React, { useState, useEffect } from 'react';
import { 
  Phone, Mail, MapPin, Search, ChevronDown, Menu, X, 
  ArrowRight, Clock, Award, FileText 
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; route: PageRoute; hasMegaMenu?: boolean }[] = [
    { label: 'Home', route: 'home' },
    { label: 'About Us', route: 'about' },
    { label: 'Services', route: 'services', hasMegaMenu: true },
    { label: 'Industries', route: 'industries' },
    { label: 'Why Choose Us', route: 'why-us' },
    { label: 'Our Team', route: 'team' },
    { label: 'Contact', route: 'contact' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-md transition-all">
      {/* Top Utility Bar in Deep Green */}
      <div className="bg-[#083238] text-white text-xs border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-2 flex flex-wrap justify-between items-center">
          <div className="flex items-center space-x-6 text-slate-300 font-mono">
            <a href="tel:0710157145" className="flex items-center space-x-1.5 hover:text-[#C9A227] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
              <span className="font-semibold text-white">0710 157 145</span>
              <span className="text-slate-400">/</span>
              <span>0711 587 775</span>
            </a>
            <a href="mailto:amorvaluersltd@gmail.com" className="flex items-center space-x-1.5 hover:text-[#C9A227] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>amorvaluersltd@gmail.com</span>
            </a>
            <div className="flex items-center space-x-1 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Mon-Fri: 8AM–5PM | Sat: 9AM–1PM</span>
            </div>
          </div>

          <div className="flex items-center space-x-4 font-mono">
            <div className="flex items-center space-x-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
              <span className="text-slate-200 font-medium">Offices:</span>
              <span className="text-white font-semibold">Nairobi • Kisumu • Eldoret • Mombasa</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={`transition-all ${isScrolled ? 'py-2.5' : 'py-3.5'} border-b border-slate-100`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
          
          {/* Logo Component */}
          <button
            onClick={() => onNavigate('home')}
            className="text-left group focus:outline-none"
          >
            <Logo variant="dark" size={isScrolled ? 'sm' : 'md'} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <div
                  key={item.route}
                  className="relative group"
                  onMouseEnter={() => item.hasMegaMenu && setShowMegaMenu(true)}
                >
                  <button
                    onClick={() => {
                      onNavigate(item.route);
                      setShowMegaMenu(false);
                    }}
                    className={`px-3 py-2 text-xs font-mono font-medium uppercase tracking-wider rounded-lg transition-all flex items-center space-x-1 ${
                      isActive
                        ? 'text-[#0B5C66] bg-teal-50 font-bold'
                        : 'text-slate-700 hover:text-[#083238] hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.hasMegaMenu && (
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showMegaMenu ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="p-2.5 text-slate-600 hover:text-[#0B5C66] hover:bg-teal-50 rounded-xl transition-colors"
              title="Search Site"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              onClick={onOpenValuationModal}
              className="hidden sm:flex items-center space-x-2 px-4 py-2.5 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors border border-[#C9A227]/40"
            >
              <Award className="w-4 h-4 text-[#C9A227]" />
              <span>Get Valuation</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      {showMegaMenu && (
        <div onMouseLeave={() => setShowMegaMenu(false)}>
          <MegaMenu
            onNavigate={onNavigate}
            onClose={() => setShowMegaMenu(false)}
            onRequestValuation={onOpenValuationModal}
          />
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#083238] text-white border-t border-slate-800 animate-fade-in px-4 py-6 space-y-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.route}
                onClick={() => {
                  onNavigate(item.route);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider flex items-center justify-between ${
                  currentRoute === item.route
                    ? 'bg-[#0B5C66] text-white'
                    : 'text-slate-200 hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#C9A227]" />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <button
              onClick={() => {
                onOpenValuationModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center space-x-2"
            >
              <Award className="w-4 h-4" />
              <span>Request Valuation Quote</span>
            </button>

            <div className="p-3 bg-white/5 rounded-xl text-xs space-y-2 text-slate-300">
              <div className="font-semibold text-white">Direct Phone Contacts:</div>
              <div className="flex justify-between">
                <a href="tel:0710157145" className="text-[#C9A227] font-bold">0710 157 145</a>
                <a href="tel:0711587775" className="text-[#C9A227] font-bold">0711 587 775</a>
              </div>
              <div className="text-[11px] text-slate-400 pt-1">
                Offices: Nairobi, Kisumu, Eldoret, Mombasa
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
