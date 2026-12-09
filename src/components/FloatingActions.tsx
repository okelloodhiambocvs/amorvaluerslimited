import React, { useState } from 'react';
import { Phone, MessageCircle, ArrowUp, X } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showCallPopup, setShowCallPopup] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 pointer-events-auto">
      {/* Phone Call Popup */}
      {showCallPopup && (
        <div className="bg-white text-slate-800 p-4 shadow-xl border border-slate-200 text-xs w-60 animate-fade-in-up">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 mb-2">
            <span className="font-semibold text-[#054457]">Direct Lines</span>
            <button
              onClick={() => setShowCallPopup(false)}
              className="text-slate-400 hover:text-slate-700"
              aria-label="Close direct lines"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-slate-600 mb-2.5">Speak with a Registered Valuer:</p>
          <div className="space-y-1.5">
            <a
              href="tel:0710157145"
              className="flex items-center justify-between px-3 py-1.5 bg-[#054457] hover:bg-[#043645] text-white rounded-md font-medium transition-colors"
            >
              <span>0710 157 145</span>
              <Phone className="w-3.5 h-3.5 text-[#C68B0A]" />
            </a>
            <a
              href="tel:0711587775"
              className="flex items-center justify-between px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-[#054457] rounded-md font-medium transition-colors"
            >
              <span>0711 587 775</span>
              <Phone className="w-3.5 h-3.5 text-[#054457]" />
            </a>
          </div>
        </div>
      )}

      {/* Compact Action Buttons Cluster — always accessible anywhere on page */}
      <div className="flex items-center gap-2">
        <a
          href="https://wa.me/254710157145?text=Hello%20Amor%20Valuers%20Limited,%20I%20would%20like%20to%20inquire%20about%20your%20valuation%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 flex items-center justify-center bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-md transition-colors"
          title="WhatsApp Us"
          aria-label="WhatsApp Us"
        >
          <MessageCircle className="w-4 h-4" />
        </a>

        <button
          onClick={() => setShowCallPopup(!showCallPopup)}
          className="w-9 h-9 flex items-center justify-center bg-[#054457] hover:bg-[#043645] text-white rounded-full shadow-md transition-colors"
          title="Call Amor Valuers"
          aria-label="Call Amor Valuers"
        >
          <Phone className="w-4 h-4 text-[#C68B0A]" />
        </button>

        <button
          onClick={scrollToTop}
          className="w-9 h-9 flex items-center justify-center bg-[#054457] hover:bg-[#043645] text-white rounded-full shadow-md border border-[#C68B0A]/50 transition-colors"
          title="Back to Top"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-4 h-4 text-[#C68B0A]" />
        </button>
      </div>
    </div>
  );
};
