import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, ArrowUp, X } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';

export const FloatingActions: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showCallPopup, setShowCallPopup] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-auto">
      {/* Phone Call Popup */}
      {showCallPopup && (
        <div className="bg-[#083238] text-white p-4 rounded-2xl shadow-2xl border border-[#C9A227]/40 text-xs w-64 animate-fade-in-up">
          <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
            <span className="font-bold text-[#C9A227] uppercase tracking-wider">Direct Lines</span>
            <button
              onClick={() => setShowCallPopup(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-slate-300 mb-3">Speak with a Senior Registered Valuer immediately:</p>
          <div className="space-y-2">
            <a
              href="tel:0710157145"
              className="flex items-center justify-between px-3 py-2 bg-[#0B5C66] hover:bg-[#084850] text-white rounded-xl font-semibold transition-colors border border-[#C9A227]/30"
            >
              <span>0710 157 145</span>
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
            </a>
            <a
              href="tel:0711587775"
              className="flex items-center justify-between px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-colors"
            >
              <span>0711 587 775</span>
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
            </a>
          </div>
        </div>
      )}

      {/* Action Buttons Cluster */}
      <div className="flex items-center space-x-3">
        
        {/* Sticky WhatsApp Floating Button */}
        <a
          href="https://wa.me/254710157145?text=Hello%20Amor%20Valuers%20Limited,%20I%20would%20like%20to%20inquire%20about%20your%20valuation%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="relative group flex items-center bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 border border-white/20"
          title="Inquire via WhatsApp"
        >
          {/* Pulse Ring effect */}
          <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping group-hover:opacity-0" />
          
          <div className="relative flex items-center space-x-2">
            <div className="relative">
              <MessageCircle className="w-6 h-6 fill-current text-white" />
              {/* Online Green Indicator Dot */}
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-300 border-2 border-[#25D366] rounded-full" />
            </div>
            
            <span className="text-xs font-bold font-mono tracking-wide hidden sm:inline-block pr-1">
              WhatsApp Us
            </span>
          </div>

          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#083238] text-white text-[11px] font-bold uppercase rounded-lg shadow-xl border border-[#C9A227]/40 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none sm:hidden">
            Chat on WhatsApp
          </span>
        </a>

        {/* Call Now Button */}
        <button
          onClick={() => setShowCallPopup(!showCallPopup)}
          className="p-3.5 bg-[#083238] hover:bg-[#0B5C66] text-white rounded-full shadow-xl border border-[#C9A227]/40 transition-all hover:scale-105 active:scale-95 group relative"
          title="Call Amor Valuers"
        >
          <Phone className="w-5 h-5 text-[#C9A227] group-hover:text-white" />
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Call Us
          </span>
        </button>

        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 bg-[#083238] hover:bg-[#0B5C66] text-white rounded-full shadow-lg transition-all hover:scale-105 border border-white/20"
            title="Back to Top"
          >
            <ArrowUp className="w-5 h-5 text-[#C9A227]" />
          </button>
        )}
      </div>
    </div>
  );
};
