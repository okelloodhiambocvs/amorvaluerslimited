import React, { useState, useMemo } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import { CORE_SERVICES, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';
import { sanitizeTextInput } from '../utils/sanitize';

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
      action: () => {
        onNavigate('contact', o.id);
        onClose();
      }
    }));

    return [...services, ...offices];
  }, [query, onNavigate, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-200 my-auto">
        <div className="relative flex items-center px-5 py-3.5 border-b border-slate-200 bg-slate-50">
          <Search className="w-4 h-4 text-[#01465A] mr-3" />
          <input
            type="text"
            maxLength={100}
            value={query}
            onChange={(e) => setQuery(sanitizeTextInput(e.target.value, 100))}
            placeholder="Search valuation services, offices..."
            className="w-full bg-transparent text-slate-800 text-sm font-medium placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-md transition-colors"
            title="Close"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 divide-y divide-slate-100">
          {!query.trim() ? (
            <div className="py-6 text-center text-slate-500">
              <p className="text-xs font-medium text-[#054457] mb-3">Popular Searches</p>
              <div className="flex flex-wrap gap-2 justify-center max-w-md mx-auto">
                {['Property Valuation', 'Asset Tagging', 'NEMA EIA', 'Mortgage Valuation', 'Nairobi Office', 'Due Diligence'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-[#054457] hover:text-white text-[#054457] text-xs font-medium rounded-md transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-10 text-center text-slate-500">
              <p className="text-sm font-medium text-slate-700">No results found for "{query}"</p>
              <p className="text-xs text-slate-400 mt-1">Try searching for keywords like "Valuation", "EIA", or "Kisumu".</p>
            </div>
          ) : (
            searchResults.map((res, idx) => (
              <button
                key={idx}
                onClick={res.action}
                className="w-full text-left py-3 px-2 hover:bg-slate-50 transition-colors flex items-center justify-between group"
              >
                <div className="flex-1 min-w-0 pr-3">
                  <span className="text-[11px] font-medium text-[#C68B0A] block">
                    {res.type}
                  </span>
                  <h4 className="text-sm font-medium text-[#054457] truncate">
                    {res.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {res.desc}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#054457] shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
