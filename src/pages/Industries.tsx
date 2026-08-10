import React from 'react';
import { 
  Building2, Landmark, Building, MapPin, Shield, Scale, 
  HardHat, Globe, Activity, ArrowRight, CheckCircle2, Calculator 
} from 'lucide-react';
import { INDUSTRIES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface IndustriesProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  initialIndustryId?: string;
}

export const Industries: React.FC<IndustriesProps> = ({
  onNavigate,
  onOpenValuationModal,
  initialIndustryId
}) => {
  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="Industries We Serve | Real Estate & Asset Valuation Kenya"
        description="Amor Valuers Limited delivers specialized property and asset valuation services for Banks, Government, Insurance, Law Firms, Developers, NGOs, and Corporate Organizations."
      />

      {/* Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Building className="w-4 h-4" />
            <span>Target Sectors & Institutional Clients</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            Industries We Serve Across Kenya
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Tailored valuation, due diligence, and environmental advisory solutions for banking, infrastructure, government, legal, and commercial entities.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.id}
              id={ind.id}
              className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200/80 space-y-6 scroll-mt-28 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#083238] text-[#C9A227] flex items-center justify-center shadow-md border border-[#C9A227]/30">
                    <Building className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-normal text-[#083238]">
                      {ind.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-mono font-medium">Specialized Sector Advisory</span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {ind.description}
                </p>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                  <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-wider block">
                    Key Valuation Services Required:
                  </span>
                  <div className="space-y-1 text-xs text-slate-700 font-sans">
                    {ind.keyServices.map((ks, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A227] shrink-0" />
                        <span>{ks}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-[#083238]/5 rounded-xl border border-[#083238]/10 text-xs text-slate-700 font-sans">
                  <strong className="font-mono font-semibold text-[#083238]">Track Record Highlight:</strong> {ind.caseHighlight}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono">
                <button
                  onClick={() => onNavigate('services')}
                  className="text-xs font-medium text-[#0B5C66] hover:underline flex items-center space-x-1"
                >
                  <span>Explore Associated Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onOpenValuationModal}
                  className="px-4 py-2 bg-[#083238] hover:bg-[#0B5C66] text-white font-medium text-xs rounded-xl transition-colors border border-[#C9A227]/30"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bar */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-[#083238] text-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C9A227]/30">
          <div className="space-y-2">
            <h3 className="text-2xl font-heading font-normal text-white">
              Don't See Your Specific Industry Sector?
            </h3>
            <p className="text-xs text-slate-300 font-sans">
              Our Senior Registered Valuers handle specialized custom appraisals across all asset classes in Kenya.
            </p>
          </div>
          <button
            onClick={onOpenValuationModal}
            className="px-8 py-4 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg shrink-0"
          >
            Inquire with Senior Valuers
          </button>
        </div>
      </section>

    </div>
  );
};
