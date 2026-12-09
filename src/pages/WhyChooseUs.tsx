import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { TrustIndicators } from '../components/TrustIndicators';
import { WhyChooseUsFlowchart } from '../components/WhyChooseUsFlowchart';

interface WhyChooseUsProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenValuationModal }) => {
  const pillars = [
    {
      title: '01. Registered & Licensed Professionals',
      desc: 'Our technical valuation team consists of registered and licensed Land Economists and Valuers holding active practicing certificates issued by the Valuers Registration Board (VRB) under the Valuers Act Cap 532 of the Laws of Kenya, alongside corporate memberships with ISK and NEMA.',
      bullets: ['Compliance with Valuers Act Cap 532', 'NEMA Certified Lead Environmental Experts', 'Corporate membership with ISK (VEMS Chapter)']
    },
    {
      title: '02. Uncompromised Independent Reports',
      desc: 'We maintain zero-conflict independence across open market appraisals, mortgage valuations for commercial banks, compulsory acquisition audits, and financial reporting appraisals. Findings reflect empirical market evidence, verified lease yields, and physical asset conditions.',
      bullets: ['Zero-bias independence policy', 'Adherence to ISK Code of Ethics', 'Court and credit-committee defensible reports']
    },
    {
      title: '03. Data-Driven Market Analytics',
      desc: 'Our valuation opinions are grounded in transaction data and macroeconomic land metrics across all 47 counties in Kenya, combining quantitative DCF modeling with qualitative field verification.',
      bullets: ['47-county real estate transaction database', 'Econometric DCF yield and cap rate modeling', 'Verified lease and yield benchmarks']
    },
    {
      title: '04. Advanced GIS & Drone Spatial Mapping',
      desc: 'We integrate Geographic Information Systems (GIS), RTK drone aerial photogrammetry, and spatial boundary verification into land and infrastructure valuations to verify Registry Index Maps (RIM) against ground realities.',
      bullets: ['Sub-meter RTK drone aerial photogrammetry', 'Automated GIS boundary and beacon overlays', 'Digital spatial wayleave encroachment detection']
    },
    {
      title: '05. Modern International Valuation Methodologies',
      desc: 'Our valuation frameworks align with International Valuation Standards (IVS), RICS Red Book best practices, and IFRS 16 / IAS 16, applying Direct Market Comparison, Income Capitalization, DCF, Depreciated Replacement Cost (DRC), and Residual Land Analysis.',
      bullets: ['Adherence to IVS and RICS Red Book', 'IFRS 16 and IAS 16 balance sheet compliance', 'Multi-scenario DCF and residual modeling']
    },
    {
      title: '06. Double-Tier Quality Assurance Framework',
      desc: 'Before any valuation report is sealed and dispatched, it undergoes dual-tier peer review: first by a Senior Quality Auditor checking registry searches and beacon coordinates, and second by a Principal Registered Valuer.',
      bullets: ['Dual-layer peer review and cross-verification', 'Registry search and beacon audit validation', 'Defect-free report assurance']
    },
    {
      title: '07. Strategic National Presence Across Kenya',
      desc: 'With regional branch offices in Nairobi, Kisumu, Eldoret, and Mombasa, Amor Valuers Limited delivers rapid coverage across all 47 counties with deep familiarity with regional land registries and county planning regulations.',
      bullets: ['Physical offices in Nairobi, Kisumu, Eldoret & Mombasa', 'Local county land registry familiarity', 'Fast mobilization for regional county assignments']
    },
    {
      title: '08. Fast-Track Express Turnarounds',
      desc: 'We operate dedicated express field teams capable of delivering standard residential and commercial valuation reports within 48 to 72 hours, with secure digital PDF dispatches directly to credit officers.',
      bullets: ['Express 48 to 72 hour turnaround options', 'Direct secure PDF transmission to lenders', 'Real-time inspection status updates']
    }
  ];

  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Why Choose Us | The Amor Valuers Standard"
        description="Discover why leading financial institutions, government ministries, and corporate funds choose Amor Valuers Limited for property valuation and asset advisory."
      />

      {/* Header Banner */}
      <section className="bg-[#054457] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            Why Choose Amor Valuers Limited
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            Combining technical excellence, spatial precision, international standard methodologies, and uncompromising integrity to protect and optimize your real estate assets.
          </p>
        </div>
      </section>

      {/* Flowchart Section — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <WhyChooseUsFlowchart
            heading="Why Choose Us?"
            subtitle="The four pillars guiding every instruction from inspection to certified valuation delivery."
          />
        </div>
      </section>

      {/* Detailed Methodology Pillars — LOGO DEEP TEAL/GREEN */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white">
            Technical Standards & Execution Pillars
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-heading font-normal text-white">
                    {p.title}
                  </h3>

                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                    {p.desc}
                  </p>

                  <p className="text-sm font-medium text-[#F6C453] pt-0.5">
                    {p.bullets.join(' · ')}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    onClick={onOpenValuationModal}
                    className="text-sm font-medium text-white hover:text-[#F6C453] hover:underline inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators Integration — KEPT UNCHANGED */}
      <TrustIndicators />

      {/* CTA Bar */}
      <section className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#054457] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl font-heading font-normal text-white">
                Experience the Amor Standard Today
              </h3>
              <p className="text-sm text-slate-200 max-w-xl">
                Submit your property valuation instructions or request a formal technical proposal from our senior land economists.
              </p>
            </div>
            <button
              onClick={onOpenValuationModal}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md shrink-0 transition-colors whitespace-nowrap"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
