import React, { useState } from 'react';
import { 
  Building2, Target, Eye, ShieldCheck, Award, MapPin, 
  CheckCircle2, Users, FileCheck, ArrowRight, Phone, Clock 
} from 'lucide-react';
import { COMPANY_DETAILS, CLIENT_INSTITUTIONS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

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
    { title: 'Confidentiality', desc: 'Bank-level data protection and privacy for institutional and private portfolios.' },
    { title: 'Sustainability', desc: 'Incorporating NEMA environmental safeguards and ESG principles into valuation.' }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="About Us | Registered Valuers & Real Estate Consultants Kenya" 
        description="Learn about Amor Valuers Limited, incorporated in 2025 as Kenya's premier property valuation, asset valuation, land economics, and environmental advisory firm."
      />

      {/* Page Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>Corporate Overview</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            About Amor Valuers Limited
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Delivering accurate, independent, and legally defensible valuation reports and strategic real estate advisory across Kenya.
          </p>
        </div>
      </section>

      {/* Who We Are & Our Story */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#0B5C66]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0B5C66]" />
              <span className="text-xs font-mono font-medium uppercase tracking-wider text-[#0B5C66]">
                Who We Are & Our Story
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
              Pioneering Professional Excellence in Property & Asset Advisory
            </h2>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed font-sans">
              Amor Valuers Limited is a professionally registered valuation and real estate consultancy firm committed to providing reliable, independent, and accurate property and asset valuation services throughout Kenya.
            </p>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed font-sans">
              Incorporated in 2025, the company has rapidly established itself as a trusted consultancy by delivering high-quality valuation reports, strategic real estate advisory services, and professional consultancy solutions to government agencies, financial institutions, corporate organizations, development partners, legal firms, private investors, and individual property owners.
            </p>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed font-sans">
              Our expertise extends across residential, commercial, industrial, agricultural, institutional, and mixed-use developments. We combine technical excellence, industry knowledge, modern valuation methodologies, and local market intelligence to produce objective reports that support informed investment, lending, insurance, taxation, litigation, acquisition, compensation, and development decisions.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#083238] text-white rounded-3xl p-8 shadow-2xl border border-[#C9A227]/30 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider">
                Our Corporate Philosophy
              </span>
              <h3 className="text-xl font-heading font-normal text-white">
                "Every Property Tells a Story, Every Asset Holds Measurable Value."
              </h3>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              We believe every client deserves accurate, timely, and professional advice that creates complete confidence in decision-making—whether securing a bank mortgage, negotiating land compensation, or executing balance sheet audits.
            </p>

            <div className="pt-4 border-t border-white/10 space-y-3 font-mono">
              <div className="text-xs text-slate-300 flex items-center justify-between">
                <span>Incorporated Year:</span>
                <span className="font-medium text-white">2025</span>
              </div>
              <div className="text-xs text-slate-300 flex items-center justify-between">
                <span>Coverage Scope:</span>
                <span className="font-medium text-[#C9A227]">All 47 Counties in Kenya</span>
              </div>
              <div className="text-xs text-slate-300 flex items-center justify-between">
                <span>Regulatory Registration:</span>
                <span className="font-medium text-white">VRB Cap 532 / ISK / NEMA</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="bg-slate-100 py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/80 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#083238] text-[#C9A227] flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-heading font-normal text-[#083238]">
              Our Vision
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              To become the most trusted, innovative, and respected valuation and real estate consultancy firm in East Africa by delivering professional services that inspire confidence, support investment, and create lasting value for our clients.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/80 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#0B5C66] text-white flex items-center justify-center border border-[#C9A227]/30">
              <Target className="w-6 h-6 text-[#C9A227]" />
            </div>
            <h3 className="text-2xl font-heading font-normal text-[#083238]">
              Our Mission
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              To provide accurate, objective, data-driven, and timely valuation and consultancy services that enable clients to make informed financial, investment, and development decisions while upholding the highest standards of integrity, professionalism, and ethical practice.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-widest block">
            Ethical Pillars
          </span>
          <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
            Our Core Values
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val, idx) => (
            <div key={idx} className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow space-y-2">
              <div className="flex items-center space-x-2 text-[#0B5C66]">
                <CheckCircle2 className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-base font-heading font-normal text-slate-800">
                  {val.title}
                </h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Institutional Credentials & World Bank / Government Experience */}
      <section className="bg-[#083238] text-white py-16 border-y border-[#C9A227]/30">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider block">
              Proven Leadership Experience
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-normal text-white">
              Institutions & Ministries Served by Our Leadership
            </h2>
            <p className="text-slate-300 text-sm font-sans">
              The leadership of Amor Valuers Limited brings together extensive experience gained from delivering high-value assignments for premier public and private sector entities:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 font-mono">
            {CLIENT_INSTITUTIONS.map((inst, idx) => (
              <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10 flex items-center space-x-3 text-xs text-slate-200 font-medium">
                <Building2 className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span>{inst}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* National Presence & Regional Hubs */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-widest block">
            National Footprint
          </span>
          <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
            Our Regional Branch Network
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto font-sans">
            Strategic physical regional hubs ensuring rapid deployment for valuation inspections across all 47 counties.
          </p>
        </div>

        {/* Branch Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 font-mono">
          {COMPANY_DETAILS.offices.map((off) => (
            <button
              key={off.id}
              onClick={() => setSelectedBranch(off.id)}
              className={`px-5 py-3 rounded-xl font-medium text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                selectedBranch === off.id
                  ? 'bg-[#083238] text-white shadow-lg border border-[#C9A227]/40'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <MapPin className={`w-4 h-4 ${selectedBranch === off.id ? 'text-[#C9A227]' : 'text-slate-400'}`} />
              <span>{off.city} {off.isHeadquarters ? '(HQ)' : ''}</span>
            </button>
          ))}
        </div>

        {/* Selected Branch Detail Box */}
        {(() => {
          const currentOff = COMPANY_DETAILS.offices.find(o => o.id === selectedBranch) || COMPANY_DETAILS.offices[0];
          return (
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="px-3 py-1 bg-[#0B5C66]/10 text-[#0B5C66] font-mono font-medium text-xs rounded-full inline-block uppercase">
                  {currentOff.isHeadquarters ? 'Headquarters' : 'Regional Branch Office'}
                </span>
                <h3 className="text-2xl font-heading font-normal text-[#083238]">
                  {currentOff.city} Office
                </h3>
                <div className="space-y-2 text-xs text-slate-600 font-sans">
                  <p><strong>Building:</strong> {currentOff.building}</p>
                  <p><strong>Address:</strong> {currentOff.address}</p>
                  <p><strong>Regional Lead:</strong> {currentOff.manager}</p>
                  <p><strong>Phone:</strong> {currentOff.phone1} / {currentOff.phone2}</p>
                  <p><strong>Email:</strong> {currentOff.email}</p>
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => onNavigate('contact', currentOff.id)}
                    className="px-5 py-2.5 bg-[#0B5C66] hover:bg-[#084850] text-white font-mono font-medium text-xs rounded-xl inline-flex items-center space-x-2 border border-[#C9A227]/30 transition-colors"
                  >
                    <span>Contact {currentOff.city} Office</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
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
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-[#083238] text-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C9A227]/30">
          <div className="space-y-2">
            <h3 className="text-2xl font-heading font-normal text-white">
              Ready to Work With Kenya's Premier Valuers?
            </h3>
            <p className="text-xs text-slate-300 font-sans">
              Get an official quotation or speak with our senior land economists now.
            </p>
          </div>
          <button
            onClick={onOpenValuationModal}
            className="px-8 py-4 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg shrink-0"
          >
            Request Valuation Quote
          </button>
        </div>
      </section>

    </div>
  );
};
