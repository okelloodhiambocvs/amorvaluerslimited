import React, { useState, useEffect } from 'react';
import { ShieldCheck, X, Check } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('amor_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('amor_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 bg-[#083238] text-white p-5 rounded-2xl shadow-2xl border border-[#C9A227]/30 animate-fade-in-up">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#C9A227]" />
          <h4 className="text-sm font-heading font-normal">Data Protection & Privacy Notice</h4>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white transition-colors"
          title="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-slate-300 mt-2 leading-relaxed font-sans">
        Amor Valuers Limited uses necessary cookies and analytics under the Kenya Data Protection Act 2019 to enhance site performance, security, and user experience.
      </p>
      <div className="mt-4 flex items-center justify-end space-x-2">
        <button
          onClick={handleAccept}
          className="px-4 py-2 bg-[#0B5C66] hover:bg-[#084850] text-white font-mono font-medium text-xs rounded-xl flex items-center space-x-1 shadow-md transition-colors border border-[#C9A227]/30"
        >
          <Check className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>Accept & Continue</span>
        </button>
      </div>
    </div>
  );
};
