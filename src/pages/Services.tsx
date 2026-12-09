import React, { useState, useEffect } from 'react';
import {
  Building2, Cpu, Compass, Building, Leaf, ShieldCheck,
  Users, TrendingUp, QrCode, Home, ShieldAlert, Scale,
  Key, Calculator, ArrowLeft, ArrowRight
} from 'lucide-react';
import { CORE_SERVICES } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface ServicesProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  initialServiceId?: string;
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
    case 'QrCode':
      return QrCode;
    case 'Home':
      return Home;
    case 'ShieldAlert':
      return ShieldAlert;
    case 'Scale':
      return Scale;
    case 'Key':
      return Key;
    default:
      return Building2;
  }
};

export const Services: React.FC<ServicesProps> = ({
  onNavigate,
  onOpenValuationModal,
  initialServiceId
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeServiceId, setActiveServiceId] = useState<string | null>(initialServiceId || null);

  useEffect(() => {
    setActiveServiceId(initialServiceId || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [initialServiceId]);

  const categories = ['All', 'Valuation', 'Consultancy', 'Management', 'Environmental', 'Advisory'];

  const activeService = activeServiceId
    ? CORE_SERVICES.find(s => s.id === activeServiceId) || null
    : null;

  const filteredServices = selectedCategory === 'All'
    ? CORE_SERVICES
    : CORE_SERVICES.filter(s => s.category === selectedCategory);

  // Dedicated Single-Service View (when a specific service is opened)
  if (activeService) {
    const ServiceIcon = getServiceIcon(activeService.iconName);

    return (
      <div className="bg-white animate-fade-in">
        <SEOHead
          title={`${activeService.title} | Amor Valuers Limited`}
          description={activeService.shortDesc}
        />

        {/* Service Header Banner */}
        <section className="bg-[#01465A] text-white py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-4">
            <button
              onClick={() => {
                setActiveServiceId(null);
                onNavigate('services');
              }}
              className="text-sm font-medium text-[#F6C453] hover:text-white inline-flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Valuation & Consultancy Services</span>
            </button>

            <div className="flex items-center gap-3">
              <ServiceIcon className="w-7 h-7 text-[#F6C453] shrink-0" />
              <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight text-white">
                {activeService.title}
              </h1>
            </div>
          </div>
        </section>

        {/* 1. About This Service */}
        <section className="bg-white py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 max-w-4xl space-y-3">
            <h2 className="text-2xl font-heading font-normal text-[#01465A]">
              About {activeService.title}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {activeService.fullDesc}
            </p>
          </div>
        </section>

        {/* 2. How We Deliver This Service */}
        <section className="bg-slate-50/80 py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-5">
            <h2 className="text-2xl font-heading font-normal text-[#01465A]">
              How We Deliver This Service
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {activeService.process.map((p) => (
                <div key={p.step} className="bg-white p-5 rounded-md shadow-xs space-y-2">
                  <div className="text-sm font-semibold text-[#01465A] tabular-nums">
                    0{p.step}. {p.title}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Call to Action */}
        <section className="bg-white py-8 lg:py-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="bg-[#01465A] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="text-2xl font-heading font-normal text-white">
                  Request a Quote for {activeService.title}
                </h3>
                <p className="text-sm text-slate-200">
                  Submit your instructions or schedule an inspection with our Senior Registered Valuers.
                </p>
              </div>
              <button
                onClick={onOpenValuationModal}
                className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center gap-2 shrink-0 transition-colors whitespace-nowrap"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>Request Quote</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Services Directory View (when visiting /services without a specific service selected)
  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Our Services | Property & Asset Valuation Kenya"
        description="Comprehensive valuation and real estate consultancy services in Kenya including Property Valuation, Asset Valuation, NEMA EIA, RAP, Due Diligence, and Estate Management."
      />

      {/* Header Banner */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            Valuation, Advisory & Environmental Services
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Select any service below to view its scope, delivery methodology, and request a quotation.
          </p>
        </div>
      </section>

      {/* Category Filter Toolbar */}
      <section className="bg-slate-50 py-4">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#01465A] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Services Directory Grid */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const ServiceIcon = getServiceIcon(service.iconName);
            return (
              <div
                key={service.id}
                className="bg-slate-50/80 p-6 flex flex-col justify-between space-y-4 rounded-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <ServiceIcon className="w-5 h-5 text-[#01465A] shrink-0" />
                    <h2 className="text-xl font-heading font-normal text-[#01465A]">
                      {service.title}
                    </h2>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => onNavigate('services', service.id)}
                    className="text-sm font-medium text-[#01465A] hover:text-[#C68B0A] inline-flex items-center gap-1 transition-colors"
                  >
                    <span>View Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onOpenValuationModal}
                    className="px-3.5 py-1.5 bg-[#01465A] hover:bg-[#013646] text-white font-medium text-xs rounded-md transition-colors whitespace-nowrap"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Bottom Bar */}
      <section className="bg-slate-50/70 py-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-[#01465A] text-white p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl font-heading font-normal text-white">
                Need a Custom Valuation or Advisory Proposal?
              </h3>
              <p className="text-sm text-slate-200">
                Contact our Senior Registered Valuers across Nairobi, Kisumu, Eldoret, and Mombasa.
              </p>
            </div>
            <button
              onClick={onOpenValuationModal}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md shrink-0 transition-colors whitespace-nowrap"
            >
              Get Valuation Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
