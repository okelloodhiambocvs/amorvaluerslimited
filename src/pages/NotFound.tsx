import React from 'react';
import { Home as HomeIcon, Search } from 'lucide-react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface NotFoundProps {
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onNavigate, onOpenSearch }) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-16 px-4 animate-fade-in">
      <SEOHead title="Page Not Found (404) | Amor Valuers Limited" />
      <div className="border border-slate-200 p-8 sm:p-10 text-center max-w-lg mx-auto space-y-5 bg-white">
        <div className="space-y-2">
          <span className="text-xs font-medium text-[#C68B0A] block">
            Error 404
          </span>
          <h1 className="text-2xl sm:text-3xl font-heading font-normal text-[#054457]">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The page or valuation resource you requested might have been moved or updated. You can use our site search or return to the homepage.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center pt-1">
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
          >
            <HomeIcon className="w-3.5 h-3.5 text-[#C68B0A]" />
            <span>Return Home</span>
          </button>

          <button
            onClick={onOpenSearch}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-[#054457] font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Site</span>
          </button>
        </div>
      </div>
    </div>
  );
};
