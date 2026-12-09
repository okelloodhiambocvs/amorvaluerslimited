import React from 'react';
import { ShieldCheck, Landmark, Globe, Leaf, Building2, MapPin } from 'lucide-react';

export const TrustIndicators: React.FC = () => {
  const trustItems = [
    {
      title: 'Valuers Registration Board',
      accent: '#01465A',
      Icon: ShieldCheck
    },
    {
      title: 'Institution of Surveyors of Kenya',
      accent: '#C68B0A',
      Icon: Landmark
    },
    {
      title: 'International Valuation Standards',
      accent: '#0A6C82',
      Icon: Globe
    },
    {
      title: 'NEMA Certified Lead Experts',
      accent: '#01465A',
      Icon: Leaf
    },
    {
      title: 'Empanelled Banking Partners',
      accent: '#C68B0A',
      Icon: Building2
    },
    {
      title: 'Nationwide 47-County Coverage',
      accent: '#0A6C82',
      Icon: MapPin
    }
  ];

  return (
    <section className="py-10 lg:py-12 bg-[#F4F7F8]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div>
          <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-[#01465A] leading-tight">
            REGULATORY STANDARDS & TRUST
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustItems.map((item, idx) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="h-1.5 w-full" style={{ backgroundColor: item.accent }} />
                <div className="p-5 flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${item.accent}12`, color: item.accent }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-heading font-semibold text-[#01465A] leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
