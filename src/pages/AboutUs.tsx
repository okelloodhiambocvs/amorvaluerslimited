import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_DETAILS, CLIENT_INSTITUTIONS, INDUSTRIES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { WhyChooseUsFlowchart } from '../components/WhyChooseUsFlowchart';

interface AboutUsProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onNavigate, onOpenValuationModal }) => {
  const [selectedBranch, setSelectedBranch] = useState('nairobi');

  const coreValues = [
    { title: 'Integrity', desc: 'Unwavering independence, truthfulness, and ethical practice in every report.' },
    { title: 'Professional Excellence', desc: 'Strict compliance with VRB Cap 532, ISK, and International Valuation Standards (IVS).' },
    { title: 'Accuracy', desc: 'Rigorous data triangulation, GIS spatial mapping, and double-tier peer reviews.' },
    { title: 'Client Commitment', desc: 'Dedicated responsiveness, express turnarounds, and board-ready reporting.' },
    { title: 'Innovation', desc: 'Pioneering technology with digital asset tagging, drone surveying, and spatial databases.' },
    { title: 'Confidentiality', desc: 'Bank-level data protection and privacy protocols for institutional and private portfolios.' },
    { title: 'Sustainability', desc: 'Incorporating NEMA environmental safeguards and ESG principles into valuation.' }
  ];

  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="About Us | Registered Valuers & Real Estate Consultants Kenya"
        description="Learn about Amor Valuers Limited, incorporated in 2025 as Kenya's premier property valuation, asset valuation, land economics, and environmental advisory firm."
      />

      {/* Page Header Banner */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            About Amor Valuers Limited
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Delivering accurate, independent, and legally defensible valuation reports and strategic real estate advisory across Kenya.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-xs">
            <button
              onClick={() => onNavigate('industries')}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
            >
              Industries We Serve
            </button>
            <button
              onClick={() => onNavigate('why-us')}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => onNavigate('team')}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors"
            >
              Our Team
            </button>
          </div>
        </div>
      </section>

      {/* Who We Are & Corporate Philosophy — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#054457]">
              Pioneering Professional Excellence in Property & Asset Advisory
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Amor Valuers Limited is a professionally registered valuation and real estate consultancy firm committed to providing reliable, independent, and accurate property and asset valuation services throughout Kenya.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Incorporated in 2025, the company has established itself as a trusted consultancy by delivering high-quality valuation reports, strategic real estate advisory services, and professional consultancy solutions to government agencies, financial institutions, corporate organizations, development partners, legal firms, private investors, and individual property owners.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Our expertise extends across residential, commercial, industrial, agricultural, institutional, and mixed-use developments. We combine technical excellence, industry knowledge, modern valuation methodologies, and local market intelligence to produce objective reports that support informed investment, lending, insurance, taxation, litigation, acquisition, compensation, and development decisions.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#054457] text-white p-8 space-y-5">
            <div className="space-y-2.5">
              <h3 className="text-xl font-heading font-normal text-white">
                "Every Property Tells a Story, Every Asset Holds Measurable Value."
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                We believe every client deserves accurate, timely, and professional advice that creates complete confidence in decision-making—whether securing a bank mortgage, negotiating land compensation, or executing balance sheet audits.
              </p>
            </div>

            <div className="pt-2 space-y-2.5 text-sm">
              <div className="text-slate-200 flex items-center justify-between">
                <span>Incorporated Year</span>
                <span className="font-medium text-white tabular-nums">2025</span>
              </div>
              <div className="text-slate-200 flex items-center justify-between">
                <span>Coverage Scope</span>
                <span className="font-medium text-[#C68B0A]">All 47 Counties in Kenya</span>
              </div>
              <div className="text-slate-200 flex items-center justify-between">
                <span>Regulatory Registration</span>
                <span className="font-medium text-white">VRB Cap 532 · ISK · NEMA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission — LOGO DEEP TEAL/GREEN */}
      <section className="py-8 lg:py-10 bg-[#01465A] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-3">
            <h3 className="text-2xl font-heading font-normal text-[#F6C453]">
              Our Vision
            </h3>
            <p className="text-slate-200 text-base leading-relaxed">
              To become the most trusted, innovative, and respected valuation and real estate consultancy firm in East Africa by delivering professional services that inspire confidence, support investment, and create lasting value for our clients.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-heading font-normal text-[#F6C453]">
              Our Mission
            </h3>
            <p className="text-slate-200 text-base leading-relaxed">
              To provide accurate, objective, data-driven, and timely valuation and consultancy services that enable clients to make informed financial, investment, and development decisions while upholding the highest standards of integrity, professionalism, and ethical practice.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A]">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {coreValues.map((val, idx) => (
              <div key={idx} className="space-y-1.5">
                <h3 className="text-lg font-heading font-normal text-[#01465A]">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Corporate Clients Choose Us Flowchart — SOFT SLATE */}
      <section className="py-8 lg:py-10 bg-slate-50/70">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <WhyChooseUsFlowchart
            heading="Why Corporate Clients & Investors Trust Amor Valuers"
            subtitle="Four core commitments that guide every valuation, environmental audit, and real estate advisory brief across Kenya."
            onActionClick={() => onNavigate('why-us')}
            actionLabel="Explore Full Methodologies"
          />
        </div>
      </section>

      {/* Industries We Serve — WHITE */}
      <section className="py-8 lg:py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A]">
                Industries We Serve Across Kenya
              </h2>
              <p className="text-slate-600 text-base">
                Tailored valuation, due diligence, and environmental advisory solutions across Kenya's key institutional and commercial sectors.
              </p>
            </div>
            <button
              onClick={() => onNavigate('industries')}
              className="text-sm font-medium text-[#01465A] hover:text-[#C68B0A] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>View Full Industry Profiles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                onClick={() => onNavigate('industries', ind.id)}
                className="space-y-1.5 cursor-pointer group"
              >
                <h3 className="text-base font-heading font-normal text-[#01465A] group-hover:text-[#C68B0A] transition-colors">
                  {ind.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {ind.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Credentials — LOGO DEEP TEAL/GREEN */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-5">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white">
              Institutions & Ministries Served by Our Leadership
            </h2>
            <p className="text-slate-200 text-base">
              The leadership of Amor Valuers Limited brings together extensive experience gained from delivering high-value assignments for premier public and private sector entities:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 text-sm text-slate-100">
            {CLIENT_INSTITUTIONS.map((inst, idx) => (
              <div key={idx} className="py-1 font-medium">
                {inst}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Branch Network — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#054457]">
            Our Regional Branch Network
          </h2>
          <p className="text-slate-600 text-base max-w-xl">
            Strategic physical regional hubs ensuring rapid deployment for valuation inspections across all 47 counties.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMPANY_DETAILS.offices.map((off) => (
            <button
              key={off.id}
              onClick={() => setSelectedBranch(off.id)}
              className={`px-4 py-2 rounded-md font-medium text-xs transition-colors ${
                selectedBranch === off.id
                  ? 'bg-[#054457] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {off.city} {off.isHeadquarters ? '(HQ)' : ''}
            </button>
          ))}
        </div>

        {(() => {
          const currentOff = COMPANY_DETAILS.offices.find(o => o.id === selectedBranch) || COMPANY_DETAILS.offices[0];
          return (
            <div className="bg-slate-50/70 p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="text-sm font-medium text-[#C68B0A] block">
                  {currentOff.isHeadquarters ? 'Headquarters' : 'Regional Branch Office'}
                </span>
                <h3 className="text-2xl font-heading font-normal text-[#054457]">
                  {currentOff.city} Office
                </h3>
                <div className="space-y-1.5 text-sm text-slate-600">
                  <p><strong className="text-slate-800">Building:</strong> {currentOff.building}</p>
                  <p><strong className="text-slate-800">Address:</strong> {currentOff.address}</p>
                  <p><strong className="text-slate-800">Regional Lead:</strong> {currentOff.manager}</p>
                  <p><strong className="text-slate-800">Phone:</strong> {currentOff.phone1} / {currentOff.phone2}</p>
                  <p><strong className="text-slate-800">Email:</strong> {currentOff.email}</p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('contact', currentOff.id)}
                    className="px-4 py-2 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors"
                  >
                    <span>Contact {currentOff.city} Office</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C68B0A]" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 h-64 overflow-hidden">
                <iframe
                  title={`${currentOff.city} Location Map`}
                  src={currentOff.mapEmbedUrl}
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          );
        })()}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50/70 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#054457] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl font-heading font-normal text-white">
                Ready to Work With Kenya's Premier Valuers?
              </h3>
              <p className="text-sm text-slate-200">
                Get an official quotation or speak with our senior land economists now.
              </p>
            </div>
            <button
              onClick={onOpenValuationModal}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md shrink-0 transition-colors whitespace-nowrap"
            >
              Request Valuation Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
