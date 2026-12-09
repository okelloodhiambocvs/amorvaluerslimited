import React from 'react';
import { CORE_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';

interface MegaMenuProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onNavigate, onClose }) => {
  const serviceCategories = [
    {
      title: 'Property & Asset Valuation',
      services: CORE_SERVICES.filter(s => s.category === 'Valuation')
    },
    {
      title: 'Consultancy & Environmental Advisory',
      services: CORE_SERVICES.filter(s => s.category === 'Consultancy' || s.category === 'Environmental')
    },
    {
      title: 'Property Management & Advisory',
      services: CORE_SERVICES.filter(s => s.category === 'Management' || s.category === 'Advisory')
    }
  ];

  return (
    <div className="w-full bg-white/90 backdrop-blur-lg text-slate-800 shadow-lg py-7 px-4 lg:px-8 animate-fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {serviceCategories.map((cat, idx) => (
          <div key={idx} className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#054457]">
              {cat.title}
            </h4>
            <div className="space-y-1.5">
              {cat.services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() => {
                    onNavigate('services', svc.id);
                    onClose();
                  }}
                  className="w-full text-left py-1 text-sm font-medium text-slate-700 hover:text-[#C68B0A] transition-colors block truncate"
                >
                  {svc.title}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
