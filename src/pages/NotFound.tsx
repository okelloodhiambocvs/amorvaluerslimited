import React from 'react';
import { Home as HomeIcon, Search, Building2, Phone } from 'lucide-react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface NotFoundProps {
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate, onOpenSearch }) => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 animate-fade-in">
      <SEOHead title="Page Not Found (404) | Amor Valuers Limited" />
      <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200 text-center max-w-xl mx-auto space-y-6">
        <div className="w-20 h-20 bg-[#083238]/5 text-[#0B5C66] rounded-3xl flex items-center justify-center mx-auto shadow-inner border border-[#C9A227]/30">
          <Building2 className="w-10 h-10 text-[#C9A227]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-widest block">
            Error 404
          </span>
          <h1 className="text-3xl font-heading font-normal text-[#083238]">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
            The page or valuation resource you requested might have been moved or updated. You can use our site search or navigate back to the home view.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2 font-mono">
          <button
            onClick={() => onNavigate('home')}
            className="px-6 py-3 bg-[#083238] hover:bg-[#0B5C66] text-white font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-colors border border-[#C9A227]/30"
          >
            <HomeIcon className="w-4 h-4 text-[#C9A227]" />
            <span>Return Home</span>
          </button>

          <button
            onClick={onOpenSearch}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-xs uppercase tracking-wider rounded-xl flex items-center justify-center space-x-2 transition-colors"
          >
            <Search className="w-4 h-4 text-[#0B5C66]" />
            <span>Search Site</span>
          </button>
        </div>
      </div>
    </div>
  );
};
