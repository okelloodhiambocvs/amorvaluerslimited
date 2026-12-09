import React from 'react';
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

      {/* Honeycomb Sector Cluster */}
      <section className="py-10 lg:py-12 bg-[#F4F7F8]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <IndustriesHoneycomb
            onNavigate={onNavigate}
            onOpenValuationModal={onOpenValuationModal}
            heading="SECTOR ECOSYSTEM"
            subtitle="Click any sector hexagon below to view specialized valuation deliverables and institutional track record."
            initialSelectedId={initialIndustryId}
            showAllProfilesLink={false}
          />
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
