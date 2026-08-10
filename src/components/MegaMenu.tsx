import React from 'react';
import { 
  Building2, Cpu, Compass, Building, Leaf, ShieldCheck, 
  Users, TrendingUp, MapPin, Phone, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { CORE_SERVICES, COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';

interface MegaMenuProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onClose: () => void;
  onRequestValuation: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ onNavigate, onClose, onRequestValuation }) => {
  const serviceCategories = [
    {
      title: 'Property & Asset Valuation',
      icon: Building2,
      services: CORE_SERVICES.filter(s => s.category === 'Valuation')
    },
    {
      title: 'Consultancy & Environmental Advisory',
      icon: Leaf,
      services: CORE_SERVICES.filter(s => s.category === 'Consultancy' || s.category === 'Environmental')
    },
    {
      title: 'Property Management & RAP',
      icon: Building,
      services: CORE_SERVICES.filter(s => s.category === 'Management' || s.category === 'Advisory')
    }
  ];

  return (
    <div className="w-full bg-[#083238] text-white shadow-2xl border-t border-[#C9A227]/30 py-8 px-6 lg:px-12 animate-fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Core Services Columns (3 Cols) */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceCategories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <div key={idx} className="space-y-3 border-r last:border-0 border-white/10 pr-4">
                <div className="flex items-center space-x-2 text-[#C9A227] pb-2 border-b border-white/10">
                  <CatIcon className="w-4 h-4 shrink-0" />
                  <h4 className="text-xs font-mono font-medium uppercase tracking-wider">
                    {cat.title}
                  </h4>
                </div>
                <div className="space-y-1">
                  {cat.services.map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => {
                        onNavigate('services', svc.id);
                        onClose();
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-between group"
                    >
                      <span className="truncate">{svc.title}</span>
                      <ArrowRight className="w-3 h-3 text-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Regional Hubs & Direct Contact (1 Col) */}
        <div className="bg-white/5 rounded-2xl p-5 border border-white/10 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-mono font-medium text-[#C9A227] uppercase tracking-wider block mb-1">
              National Presence
            </span>
            <h4 className="text-sm font-heading font-normal text-white mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#C9A227]" />
              Regional Branch Offices
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-4">
              {COMPANY_DETAILS.offices.map((office) => (
                <button
                  key={office.id}
                  onClick={() => {
                    onNavigate('contact', office.id);
                    onClose();
                  }}
                  className="px-2.5 py-2 bg-white/5 hover:bg-[#0B5C66] text-left rounded-lg transition-colors border border-white/5 flex items-center justify-between"
                >
                  <span className="font-semibold text-white">{office.city}</span>
                  {office.isHeadquarters && (
                    <span className="text-[9px] bg-[#C9A227] text-slate-900 font-bold px-1 rounded">HQ</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10">
            <p className="text-[11px] text-slate-300 mb-2">Need an official VRB certified valuation?</p>
            <button
              onClick={() => {
                onRequestValuation();
                onClose();
              }}
              className="w-full py-2.5 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs rounded-xl flex items-center justify-center space-x-1 shadow-lg transition-colors"
            >
              <span>Get Valuation Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
