import React, { useState } from 'react';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { TrustIndicators } from '../components/TrustIndicators';
import { WhyChooseUsFlowchart } from '../components/WhyChooseUsFlowchart';

interface WhyChooseUsProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenValuationModal }) => {
  const [openPillarIdx, setOpenPillarIdx] = useState<number | null>(0);

  const pillars = [
    {
      num: '01',
      title: 'Registered & Licensed Professionals',
      desc: 'Our technical valuation team consists of registered and licensed Land Economists and Valuers holding active practicing certificates issued by the Valuers Registration Board (VRB) under the Valuers Act Cap 532 of the Laws of Kenya, alongside corporate memberships with ISK and NEMA.',
      bullets: ['Compliance with Valuers Act Cap 532', 'NEMA Certified Lead Environmental Experts', 'Corporate membership with ISK (VEMS Chapter)']
    },
    {
      num: '02',
      title: 'Uncompromised Independent Reports',
      desc: 'We maintain zero-conflict independence across open market appraisals, mortgage valuations for commercial banks, compulsory acquisition audits, and financial reporting appraisals. Findings reflect empirical market evidence, verified lease yields, and physical asset conditions.',
      bullets: ['Zero-bias independence policy', 'Adherence to ISK Code of Ethics', 'Court and credit-committee defensible reports']
    },
    {
      num: '03',
      title: 'Data-Driven Market Analytics',
      desc: 'Our valuation opinions are grounded in transaction data and macroeconomic land metrics across all 47 counties in Kenya, combining quantitative DCF modeling with qualitative field verification.',
      bullets: ['47-county real estate transaction database', 'Econometric DCF yield and cap rate modeling', 'Verified lease and yield benchmarks']
    },
    {
      num: '04',
      title: 'Advanced GIS & Drone Spatial Mapping',
      desc: 'We integrate Geographic Information Systems (GIS), RTK drone aerial photogrammetry, and spatial boundary verification into land and infrastructure valuations to verify Registry Index Maps (RIM) against ground realities.',
      bullets: ['Sub-meter RTK drone aerial photogrammetry', 'Automated GIS boundary and beacon overlays', 'Digital spatial wayleave encroachment detection']
    },
    {
      num: '05',
      title: 'Modern International Valuation Methodologies',
      desc: 'Our valuation frameworks align with International Valuation Standards (IVS), RICS Red Book best practices, and IFRS 16 / IAS 16, applying Direct Market Comparison, Income Capitalization, DCF, Depreciated Replacement Cost (DRC), and Residual Land Analysis.',
      bullets: ['Adherence to IVS and RICS Red Book', 'IFRS 16 and IAS 16 balance sheet compliance', 'Multi-scenario DCF and residual modeling']
    },
    {
      num: '06',
      title: 'Double-Tier Quality Assurance Framework',
      desc: 'Before any valuation report is sealed and dispatched, it undergoes dual-tier peer review: first by a Senior Quality Auditor checking registry searches and beacon coordinates, and second by a Principal Registered Valuer.',
      bullets: ['Dual-layer peer review and cross-verification', 'Registry search and beacon audit validation', 'Defect-free report assurance']
    },
    {
      num: '07',
      title: 'Strategic National Presence Across Kenya',
      desc: 'With regional branch offices in Nairobi, Kisumu, Eldoret, and Mombasa, Amor Valuers Limited delivers rapid coverage across all 47 counties with deep familiarity with regional land registries and county planning regulations.',
      bullets: ['Physical offices in Nairobi, Kisumu, Eldoret & Mombasa', 'Local county land registry familiarity', 'Fast mobilization for regional county assignments']
    },
    {
      num: '08',
      title: 'Fast-Track Express Turnarounds',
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
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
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

      {/* Technical Standards & Execution Pillars — INTERACTIVE DROPDOWN ACCORDION */}
      <section className="bg-[#01465A] text-white py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Executive Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F6C453]">
                Execution Architecture
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white leading-tight">
                Technical Standards & Execution Pillars
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Every assignment follows eight strict quality, spatial verification, and governance checkpoints before a sealed valuation report leaves our practice.
              </p>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl p-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#F6C453]">
                Quality Benchmarks
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <div className="text-lg font-heading font-semibold text-white">48–72 Hrs</div>
                  <div className="text-xs text-slate-300">Express Turnaround</div>
                </div>
                <div>
                  <div className="text-lg font-heading font-semibold text-white">Dual-Tier</div>
                  <div className="text-xs text-slate-300">Peer Review Sign-Off</div>
                </div>
                <div>
                  <div className="text-lg font-heading font-semibold text-white">47 Counties</div>
                  <div className="text-xs text-slate-300">Nationwide GIS Coverage</div>
                </div>
                <div>
                  <div className="text-lg font-heading font-semibold text-white">IVS · RICS</div>
                  <div className="text-xs text-slate-300">Global Valuation Norms</div>
                </div>
              </div>
              <div className="pt-2">
                <button
                  onClick={onOpenValuationModal}
                  className="w-full px-4 py-2.5 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Request Technical Proposal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Dropdown Accordions */}
          <div className="lg:col-span-7 space-y-2.5">
            {pillars.map((pillar, idx) => {
              const isOpen = openPillarIdx === idx;
              return (
                <div
                  key={pillar.num}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    isOpen
                      ? 'bg-white/14 border-[#F6C453]/60'
                      : 'bg-white/7 border-white/12 hover:bg-white/10'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenPillarIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="w-7 h-7 rounded-md bg-[#C68B0A] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {pillar.num}
                      </span>
                      <span className="text-base sm:text-lg font-heading font-normal text-white">
                        {pillar.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#F6C453] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pl-16 space-y-3 text-sm text-slate-200">
                      <p className="leading-relaxed">
                        {pillar.desc}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {pillar.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs sm:text-sm text-[#F6C453]">
                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regulatory Trust Matrix */}
      <TrustIndicators />

      {/* CTA Bar */}
      <section className="bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#01465A] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
