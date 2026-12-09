import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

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
    <div className="fixed bottom-16 left-4 right-4 md:left-4 md:right-auto md:max-w-sm z-40 bg-white text-slate-800 p-4 shadow-xl border border-slate-200 border-t-2 border-t-[#054457] animate-fade-in-up">
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-xs font-semibold text-[#054457]">Data Protection & Privacy Notice</h4>
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-slate-700 transition-colors"
          title="Dismiss"
          aria-label="Dismiss cookie notice"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
        Amor Valuers Limited uses necessary cookies under the Kenya Data Protection Act 2019 to improve site performance and security.
      </p>
      <div className="mt-3 flex items-center justify-end">
        <button
          onClick={handleAccept}
          className="px-3.5 py-1.5 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
};
