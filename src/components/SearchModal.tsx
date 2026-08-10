import React, { useState, useMemo } from 'react';
import { Search, X, ChevronRight, Building2, MapPin } from 'lucide-react';
import { CORE_SERVICES, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute, targetId?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const services = CORE_SERVICES.filter(
      s => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
    ).map(s => ({
      type: 'Service',
      title: s.title,
      desc: s.shortDesc,
      icon: Building2,
      action: () => {
        onNavigate('services', s.id);
        onClose();
      }
    }));

    const offices = COMPANY_DETAILS.offices.filter(
      o => o.city.toLowerCase().includes(q) || o.building.toLowerCase().includes(q)
    ).map(o => ({
      type: 'Office Location',
      title: `${o.city} Office (${o.isHeadquarters ? 'Headquarters' : 'Regional Branch'})`,
      desc: `${o.building}, ${o.address}`,
      icon: MapPin,
      action: () => {
        onNavigate('contact', o.id);
        onClose();
      }
    }));

    return [...services, ...offices];
  }, [query, onNavigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-auto">
        {/* Search Input Bar */}
        <div className="relative flex items-center px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <Search className="w-5 h-5 text-[#0B5C66] mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search valuation services, EIA, offices, or insights..."
            className="w-full bg-transparent text-slate-800 text-base sm:text-lg font-mono font-medium placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/50 transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="py-8 text-center text-slate-500">
              <p className="text-xs font-mono font-medium uppercase tracking-wider text-[#0B5C66] mb-2">Popular Searches</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto mt-3 font-mono">
                {['Property Valuation', 'Asset Tagging', 'NEMA EIA', 'Mortgage Valuation', 'Nairobi Office', 'Due Diligence'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-teal-50 hover:bg-[#0B5C66] hover:text-white text-[#083238] text-xs font-medium rounded-full transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <p className="text-base font-heading font-normal text-slate-700">No results found for "{query}"</p>
              <p className="text-xs text-slate-400 mt-1 font-sans">Try searching for keywords like "Valuation", "EIA", "Kisumu", or "Banks".</p>
            </div>
          ) : (
            searchResults.map((res, idx) => {
              const Icon = res.icon;
              return (
                <button
                  key={idx}
                  onClick={res.action}
                  className="w-full text-left p-3.5 hover:bg-slate-50 rounded-xl transition-all flex items-start group"
                >
                  <div className="p-2.5 rounded-lg bg-[#0B5C66]/10 group-hover:bg-[#0B5C66] group-hover:text-white text-[#083238] transition-colors mr-3.5 shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#C9A227]">
                        {res.type}
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-[#0B5C66] transition-colors" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#0B5C66] truncate mt-0.5">
                      {res.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {res.desc}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
          <span>Search Amor Valuers Limited Official Index</span>
          <span className="text-slate-500 font-medium">Esc or X to close</span>
        </div>
      </div>
    </div>
  );
};
