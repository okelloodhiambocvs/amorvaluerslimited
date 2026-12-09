import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { IndustriesHoneycomb } from '../components/IndustriesHoneycomb';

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
  useEffect(() => {
    if (initialIndustryId) {
      const el = document.getElementById(initialIndustryId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialIndustryId]);

  const primaryIndustries = INDUSTRIES.slice(0, 4);
  const secondaryIndustries = INDUSTRIES.slice(4);

  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Industries We Serve | Real Estate & Asset Valuation Kenya"
        description="Amor Valuers Limited delivers specialized property and asset valuation services for Banks, Government, Insurance, Law Firms, Developers, NGOs, and Corporate Organizations."
      />

      {/* Header Banner */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold uppercase tracking-wide">
            INDUSTRIES WE SERVE
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Tailored valuation, due diligence, and environmental advisory solutions for banking, infrastructure, government, legal, and commercial entities.
          </p>
        </div>
      </section>

      {/* Honeycomb Sector Cluster Overview */}
      <section className="py-10 lg:py-12 bg-[#F4F7F8]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <IndustriesHoneycomb
            onNavigate={onNavigate}
            onOpenValuationModal={onOpenValuationModal}
            heading="SECTOR ECOSYSTEM"
            subtitle="Explore our eight core industry specializations arranged around nationwide county coverage."
          />
        </div>
      </section>

      {/* Primary Industries — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {primaryIndustries.map((ind) => (
            <div
              key={ind.id}
              id={ind.id}
              className="space-y-3 scroll-mt-28 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-[#01465A]">
                  {ind.name}
                </h2>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {ind.description}
                </p>

                <div className="space-y-1 text-sm text-slate-700">
                  <div className="font-semibold text-[#01465A]">
                    Key Valuation Services Required:
                  </div>
                  <p className="text-slate-600">{ind.keyServices.join(' · ')}</p>
                </div>

                <div className="text-sm text-slate-600">
                  <strong className="text-[#01465A]">Track Record:</strong> {ind.caseHighlight}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('services')}
                  className="text-sm font-medium text-[#01465A] hover:text-[#C68B0A] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Associated Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onOpenValuationModal}
                  className="px-3.5 py-1.5 bg-[#01465A] hover:bg-[#013646] text-white font-medium text-xs rounded-md transition-colors whitespace-nowrap"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Industries — LOGO DEEP TEAL/GREEN */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {secondaryIndustries.map((ind) => (
            <div
              key={ind.id}
              id={ind.id}
              className="space-y-3 scroll-mt-28 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-white">
                  {ind.name}
                </h2>

                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  {ind.description}
                </p>

                <div className="space-y-1 text-sm text-slate-100">
                  <div className="font-semibold text-[#F6C453]">
                    Key Valuation Services Required:
                  </div>
                  <p className="text-slate-200">{ind.keyServices.join(' · ')}</p>
                </div>

                <div className="text-sm text-slate-200">
                  <strong className="text-[#F6C453]">Track Record:</strong> {ind.caseHighlight}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('services')}
                  className="text-sm font-medium text-white hover:text-[#F6C453] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Associated Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onOpenValuationModal}
                  className="px-3.5 py-1.5 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md transition-colors whitespace-nowrap"
                >
                  Request Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Bar */}
      <section className="bg-slate-50/70 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#01465A] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-white">
                CUSTOM INDUSTRY INQUIRIES
              </h3>
              <p className="text-sm text-slate-200">
                Our Senior Registered Valuers handle specialized custom appraisals across all asset classes in Kenya.
              </p>
            </div>
            <button
              onClick={onOpenValuationModal}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md shrink-0 transition-colors whitespace-nowrap"
            >
              Inquire with Senior Valuers
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
