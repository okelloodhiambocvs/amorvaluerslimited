import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Send, CheckCircle2, 
  ShieldCheck, FileText, Globe, ArrowUpRight, Download, FileCheck 
} from 'lucide-react';
import { COMPANY_DETAILS, CORE_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';
import { Logo } from './Logo';
import { downloadCompanyProfile } from '../utils/downloadCompanyProfile';

interface FooterProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  onOpenSitemap: () => void;
  onOpenLegalModal: (tab?: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  onNavigate, 
  onOpenValuationModal, 
  onOpenSitemap,
  onOpenLegalModal 
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#083238] text-white border-t-4 border-[#C9A227] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        
        {/* Top Grid: Brand & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          <div className="lg:col-span-5 space-y-4">
            <button 
              onClick={() => onNavigate('home')} 
              className="text-left focus:outline-none block"
            >
              <Logo variant="light" size="md" />
            </button>

            <p className="text-xs text-slate-300 leading-relaxed max-w-lg">
              Amor Valuers Limited is Kenya's leading registered property valuation, asset valuation, land economy, and environmental consultancy firm. Delivering rigorous, legally defensible valuation reports for banks, government ministries, corporate funds, and private investors nationwide.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[11px]">
                VRB Reg. Cap 532
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[11px]">
                ISK Compliant
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-md font-mono text-[11px]">
                NEMA Lead Certified
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider block mb-1">
                Real Estate Insights Dispatch
              </span>
              <h4 className="text-base font-heading font-normal text-white">
                Subscribe to Market Intelligence & Legal Updates
              </h4>
              <p className="text-xs text-slate-300 mt-1 font-sans">
                Get quarterly valuation benchmarks, NEMA compliance updates, and land law insights directly to your inbox.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter corporate email address..."
                className="flex-1 px-4 py-2.5 bg-slate-900/80 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#C9A227] font-sans"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#0B5C66] hover:bg-[#084850] text-white font-mono font-medium text-xs rounded-xl flex items-center justify-center space-x-1.5 shadow-lg transition-colors shrink-0 border border-[#C9A227]/30"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5 text-[#C9A227]" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 font-semibold mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Thank you for subscribing to Amor Valuers Insights!
              </p>
            )}
          </div>

        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-normal uppercase tracking-wider text-[#C9A227] pb-2 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              {[
                { label: 'About Amor Valuers', route: 'about' },
                { label: 'Core Services Portfolio', route: 'services' },
                { label: 'Industries We Serve', route: 'industries' },
                { label: 'Why Choose Us', route: 'why-us' },
                { label: 'Leadership & Team', route: 'team' },
                { label: 'Contact Regional Offices', route: 'contact' }
              ].map((item, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavigate(item.route as PageRoute)}
                    className="hover:text-white hover:underline transition-colors flex items-center gap-1.5"
                  >
                    <ArrowUpRight className="w-3 h-3 text-[#C9A227]" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-normal uppercase tracking-wider text-[#C9A227] pb-2 border-b border-white/10">
              Valuation Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-mono">
              {CORE_SERVICES.slice(0, 8).map((svc) => (
                <li key={svc.id}>
                  <button
                    onClick={() => onNavigate('services', svc.id)}
                    className="hover:text-white hover:underline transition-colors text-left truncate block w-full"
                  >
                    • {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Regional Hubs */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-normal uppercase tracking-wider text-[#C9A227] pb-2 border-b border-white/10">
              Regional Offices
            </h4>
            <div className="space-y-2.5 text-xs text-slate-300 font-mono">
              {COMPANY_DETAILS.offices.map((off) => (
                <div key={off.id} className="p-2 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex items-center justify-between font-medium text-white">
                    <span>{off.city} {off.isHeadquarters ? '(HQ)' : ''}</span>
                    <button
                      onClick={() => onNavigate('contact', off.id)}
                      className="text-[10px] text-[#C9A227] hover:underline"
                    >
                      Map
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate font-sans">{off.building}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-heading font-normal uppercase tracking-wider text-[#C9A227] pb-2 border-b border-white/10">
              Official Contact
            </h4>
            <div className="space-y-3 text-xs text-slate-300 font-mono">
              <div>
                <span className="text-slate-400 text-[10px] uppercase font-medium block">Phone Numbers</span>
                <div className="text-white font-medium flex flex-col space-y-1 mt-0.5">
                  <a href="tel:0710157145" className="hover:text-[#C9A227] transition-colors">0710 157 145</a>
                  <a href="tel:0711587775" className="hover:text-[#C9A227] transition-colors">0711 587 775</a>
                </div>
              </div>

              <div>
                <span className="text-slate-400 text-[10px] uppercase font-medium block">Official Email</span>
                <a href="mailto:amorvaluersltd@gmail.com" className="text-white font-medium hover:text-[#C9A227] transition-colors block mt-0.5">
                  amorvaluersltd@gmail.com
                </a>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  onClick={downloadCompanyProfile}
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white font-mono font-bold text-xs rounded-xl border border-white/20 shadow-md transition-all hover:scale-102 flex items-center justify-center space-x-2"
                >
                  <Download className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Download PDF Brochure</span>
                </button>

                <button
                  onClick={onOpenValuationModal}
                  className="w-full py-2.5 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-bold text-xs rounded-xl shadow-lg transition-colors uppercase tracking-wider"
                >
                  Request Valuation Quote
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-slate-300 gap-4">
          <p className="text-slate-400">© {new Date().getFullYear()} Amor Valuers Limited. All Rights Reserved. VRB Reg. Cap 532 • Incorporated in Kenya.</p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 sm:gap-4 font-mono">
            <button 
              onClick={() => onOpenLegalModal('privacy')} 
              className="text-[#C9A227] hover:text-white font-semibold transition-colors flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-[#C9A227]/30"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Privacy Policy</span>
            </button>
            <button 
              onClick={() => onOpenLegalModal('terms')} 
              className="text-[#C9A227] hover:text-white font-semibold transition-colors flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg border border-[#C9A227]/30"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Terms & Conditions</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <button onClick={onOpenSitemap} className="hover:text-white text-slate-400 transition-colors">
              XML Sitemap
            </button>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-white text-slate-400 transition-colors">
              Locations
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
