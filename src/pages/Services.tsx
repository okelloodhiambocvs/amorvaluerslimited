import React, { useState, useEffect } from 'react';
import { 
  Building2, Cpu, Compass, Building, Leaf, ShieldCheck, 
  Users, TrendingUp, QrCode, Home, ShieldAlert, Scale, 
  Key, ArrowRight, CheckCircle2, HelpCircle, Calculator, ChevronDown, ChevronUp 
} from 'lucide-react';
import { CORE_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface ServicesProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  initialServiceId?: string;
}

export const Services: React.FC<ServicesProps> = ({
  onNavigate,
  onOpenValuationModal,
  initialServiceId
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedFaqService, setExpandedFaqService] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId) {
      const el = document.getElementById(initialServiceId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialServiceId]);

  const categories = ['All', 'Valuation', 'Consultancy', 'Management', 'Environmental', 'Advisory'];

  const filteredServices = selectedCategory === 'All'
    ? CORE_SERVICES
    : CORE_SERVICES.filter(s => s.category === selectedCategory);

  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="Our Services | Property & Asset Valuation Kenya"
        description="Comprehensive valuation and real estate consultancy services in Kenya including Property Valuation, Asset Valuation, NEMA EIA, RAP, Due Diligence, and Estate Management."
      />

      {/* Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>Comprehensive Professional Catalog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            Valuation, Advisory & Environmental Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Delivering IVS-compliant property and asset valuation, NEMA environmental assessments, and land economics consultancy across Kenya.
          </p>
        </div>
      </section>

      {/* Category Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-white rounded-2xl shadow-md border border-slate-200 font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-medium uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-[#0B5C66] text-white shadow-md border border-[#C9A227]/30'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-16">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-slate-200/80 scroll-mt-28 space-y-8"
          >
            {/* Title & Category Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-1">
                <span className="px-3 py-1 bg-[#0B5C66]/10 text-[#0B5C66] font-mono font-medium text-xs rounded-full inline-block uppercase tracking-wider">
                  {service.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-normal text-[#083238]">
                  {service.title}
                </h2>
              </div>
              <button
                onClick={onOpenValuationModal}
                className="px-6 py-3 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-md inline-flex items-center space-x-2 transition-colors shrink-0 border border-[#C9A227]/30"
              >
                <Calculator className="w-4 h-4 text-[#C9A227]" />
                <span>Request Quote for This Service</span>
              </button>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Description & Benefits */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {service.fullDesc}
                </p>

                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-wider">
                    Key Advantages & Value Delivered:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.benefits.map((b, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs text-slate-700 p-2.5 bg-slate-50 rounded-xl font-sans">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-medium text-slate-500 uppercase tracking-wider">
                    Industries Served:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.industriesServed.map((ind, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-slate-100 text-slate-700 font-mono font-medium text-xs rounded-lg">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Service Process Workflow */}
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
                <h4 className="text-sm font-heading font-normal text-[#083238]">
                  Methodology & Execution Steps
                </h4>

                <div className="space-y-3 font-sans">
                  {service.process.map((p) => (
                    <div key={p.step} className="flex items-start space-x-3 text-xs">
                      <div className="w-6 h-6 rounded-full bg-[#0B5C66] text-white font-mono font-bold flex items-center justify-center shrink-0">
                        {p.step}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800">{p.title}</div>
                        <div className="text-slate-500">{p.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Targeted FAQs if available */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="pt-6 border-t border-slate-100 space-y-3">
                <h4 className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-wider flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-[#C9A227]" />
                  <span>Frequently Asked Questions regarding {service.title}</span>
                </h4>

                <div className="space-y-2 font-sans">
                  {service.faqs.map((faq, fIdx) => (
                    <div key={fIdx} className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs">
                      <div className="font-semibold text-slate-800 mb-1">
                        Q: {faq.question}
                      </div>
                      <div className="text-slate-600 leading-relaxed">
                        A: {faq.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        ))}
      </section>

      {/* CTA Bottom Bar */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-[#083238] text-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C9A227]/30">
          <div className="space-y-2">
            <h3 className="text-2xl font-heading font-normal text-white">
              Need a Custom Valuation or Advisory Proposal?
            </h3>
            <p className="text-xs text-slate-300 font-sans">
              Contact our Senior Registered Valuers across Nairobi, Kisumu, Eldoret, and Mombasa.
            </p>
          </div>
          <button
            onClick={onOpenValuationModal}
            className="px-8 py-4 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg shrink-0"
          >
            Get Valuation Quote
          </button>
        </div>
      </section>

    </div>
  );
};
