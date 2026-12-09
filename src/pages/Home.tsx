import React from 'react';
import {
  Building2, Cpu, Compass, Building, Leaf, Users, ShieldCheck, TrendingUp,
  Phone, Calculator, ArrowRight
} from 'lucide-react';
import keyHandoverImg from '../assets/images/african_key_handover_1785229766246.jpg';
import valuationDocsImg from '../assets/images/property_valuation_docs_1785229902524.jpg';
import { COMPANY_DETAILS, CORE_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { TrustIndicators } from '../components/TrustIndicators';
import { WhyChooseUsFlowchart } from '../components/WhyChooseUsFlowchart';

interface HomeProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

const getServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'Cpu':
      return Cpu;
    case 'Compass':
      return Compass;
    case 'Building':
      return Building;
    case 'Leaf':
      return Leaf;
    case 'Users':
      return Users;
    case 'ShieldCheck':
      return ShieldCheck;
    case 'TrendingUp':
      return TrendingUp;
    default:
      return Building2;
  }
};

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenValuationModal }) => {
  return (
    <div className="bg-white">
      <SEOHead title="Home | Premier Property & Asset Valuation Kenya" />

      {/* 1. HERO SECTION — LOGO DEEP TEAL/GREEN */}
      <section className="bg-[#01465A] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 lg:py-14">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-normal tracking-tight leading-[1.12] text-white">
                Precision That Defines{' '}
                <span className="text-[#C68B0A]">Property Value.</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl">
                {COMPANY_DETAILS.heroSubtitle}
              </p>

              <div className="pt-1 flex flex-wrap gap-3 items-center">
                <button
                  onClick={onOpenValuationModal}
                  className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>Get a Valuation</span>
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C68B0A]" />
                  <span>Contact Us</span>
                </button>

                <button
                  onClick={() => onNavigate('about')}
                  className="px-3 py-2 text-slate-200 hover:text-white font-medium text-sm inline-flex items-center gap-1 hover:underline transition-colors whitespace-nowrap"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-200">
                <span>Licensed VRB Reg. Cap 532</span>
                <span aria-hidden="true" className="text-[#C68B0A]">·</span>
                <span>ISK Certified Land Economists</span>
                <span aria-hidden="true" className="text-[#C68B0A]">·</span>
                <span>NEMA Accredited Lead Experts</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-[#013646]">
                <img
                  src={keyHandoverImg}
                  alt="Property Valuation and Key Handover in Kenya"
                  className="w-full h-[260px] sm:h-[320px] lg:h-[350px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT AMOR VALUERS PREVIEW — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A] leading-tight">
              A Professionally Registered Valuation & Real Estate Advisory Firm
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Amor Valuers Limited is a professionally registered valuation and real estate consultancy firm committed to providing reliable, independent, and accurate property and asset valuation services throughout Kenya.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Incorporated in 2025, the company delivers valuation reports, strategic real estate advisory services, and professional consultancy solutions to government agencies, financial institutions, corporate organizations, development partners, legal firms, private investors, and individual property owners.
            </p>

            <div className="pt-1">
              <button
                onClick={() => onNavigate('about')}
                className="px-4 py-2 bg-[#01465A] hover:bg-[#013646] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C68B0A]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden">
              <img
                src={valuationDocsImg}
                alt="Amor Valuers Property Valuation Documents and Appraisal Plans"
                className="w-full h-[300px] lg:h-[340px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CONSULTANCY & VALUATION SERVICES — LOGO COLOR (#01465A), CONCISE TITLES + LINKS ONLY */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white">
              Our Core Consultancy & Valuation Services
            </h2>

            <button
              onClick={() => onNavigate('services')}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
            {CORE_SERVICES.slice(0, 8).map((service) => {
              const ServiceIcon = getServiceIcon(service.iconName);
              return (
                <div
                  key={service.id}
                  className="bg-white/8 p-5 rounded-md flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-center gap-2.5">
                    <ServiceIcon className="w-5 h-5 text-[#F6C453] shrink-0" />
                    <h3 className="text-lg font-heading font-normal text-white leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <button
                      onClick={() => onNavigate('services', service.id)}
                      className="font-medium text-white hover:text-[#F6C453] hover:underline transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={onOpenValuationModal}
                      className="font-medium text-slate-200 hover:text-white transition-colors"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TRUST INDICATORS — CREATIVE FLOWCHART-INSPIRED DESIGN */}
      <TrustIndicators />

      {/* 5. WHY CHOOSE US FLOWCHART — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <WhyChooseUsFlowchart
            heading="Why Corporate Clients & Investors Trust Amor Valuers"
            subtitle="Four core commitments that guide every valuation, environmental audit, and real estate advisory brief across all 47 counties."
            onActionClick={() => onNavigate('why-us')}
            actionLabel="Discover Our Full Methodologies"
          />
        </div>
      </section>

      {/* 6. COMPACT CALL TO ACTION BAR */}
      <section className="bg-slate-50/70 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#01465A] text-white p-6 lg:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-heading font-normal leading-tight text-white">
                Need Professional Property Valuation or Advisory Services?
              </h2>
              <p className="text-slate-200 text-base">
                Speak with our senior land economists and registered valuers across our Nairobi, Kisumu, Eldoret, and Mombasa offices today.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                onClick={onOpenValuationModal}
                className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Request Quote</span>
              </button>
              <a
                href="tel:0710157145"
                className="px-4 py-2 bg-white/15 hover:bg-white/25 text-white font-medium text-xs rounded-md inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#F6C453]" />
                <span>Call 0710 157 145</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
