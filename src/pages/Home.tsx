import React, { useState, useEffect } from 'react';
import { 
  Building2, ArrowRight, ShieldCheck, Award, MapPin, CheckCircle2, 
  TrendingUp, Users, Clock, FileCheck, Phone, ChevronRight, Calculator, 
  ChevronLeft, Star, Layers, Activity, Cpu, Compass, Building, Leaf, Shield, Sparkles, Key,
  ChevronDown, HelpCircle, MessageSquare
} from 'lucide-react';
import keyHandoverImg from '../assets/images/african_key_handover_1785229766246.jpg';
import valuationDocsImg from '../assets/images/property_valuation_docs_1785229902524.jpg';
import willisImg from '../assets/images/willis_misisare_portrait_1785242324288.jpg';
import abelImg from '../assets/images/abel_onyango_portrait_1785242337777.jpg';
import davidImg from '../assets/images/david_mwangi_portrait_1785242351563.jpg';
import susanImg from '../assets/images/susan_karani_portrait_1785242363527.jpg';
import eteImg from '../assets/images/ete_omondi_portrait_1785242376572.jpg';
import { 
  COMPANY_DETAILS, STATS, CORE_SERVICES, INDUSTRIES, 
  TESTIMONIALS, CLIENT_INSTITUTIONS, FAQS 
} from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { TrustIndicators } from '../components/TrustIndicators';
import { ClientTestimonials } from '../components/ClientTestimonials';

interface HomeProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop',
    title: 'Precision Commercial & Real Estate Valuation',
    tag: 'Commercial & Residential Assets'
  },
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=2000&auto=format&fit=crop',
    title: 'GIS Mapping & Infrastructure Spatial Studies',
    tag: 'Infrastructure & Spatial Planning'
  },
  {
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop',
    title: 'Agricultural Schemes & Land Economics',
    tag: 'National Irrigation & Agricultural Assets'
  },
  {
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2000&auto=format&fit=crop',
    title: 'Specialized Industrial Plant & Machinery Valuation',
    tag: 'Maritime, Power & Manufacturing Assets'
  }
];

export const Home: React.FC<HomeProps> = ({ onNavigate, onOpenValuationModal }) => {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const whyChooseUsGrid = [
    {
      title: 'Licensed VRB Professionals',
      desc: '100% certified under Valuers Registration Board (Cap 532) & Institution of Surveyors of Kenya (ISK).',
      icon: Award
    },
    {
      title: 'Independent Objective Reporting',
      desc: 'Uncompromised, data-driven valuations compliant with International Valuation Standards (IVS).',
      icon: ShieldCheck
    },
    {
      title: 'Technology & GIS Driven',
      desc: 'Utilizing satellite GIS spatial mapping, high-density drone surveying, and barcode tagging software.',
      icon: Cpu
    },
    {
      title: 'Nationwide Regional Coverage',
      desc: 'Physical presence with regional offices in Nairobi, Kisumu, Eldoret, and Mombasa for rapid deployment.',
      icon: MapPin
    },
    {
      title: 'Quality Assurance System',
      desc: 'Double-tier internal peer review on every report before credit committee or court submission.',
      icon: CheckCircle2
    },
    {
      title: 'Strict Confidentiality',
      desc: 'Bank-level data security and privacy protocols for high-net-worth and institutional assets.',
      icon: Shield
    },
    {
      title: 'Timely 48-Hour Delivery',
      desc: 'Express turnaround schedules tailored for urgent bank mortgages, auctions, and legal deadlines.',
      icon: Clock
    },
    {
      title: 'Data-Driven Reports',
      desc: 'Comprehensive market absorption surveys, yield statistics, and land registry searches.',
      icon: FileCheck
    }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-12">
      <SEOHead title="Home | Premier Property & Asset Valuation Kenya" />

      {/* 1. HERO SECTION WITH BACKGROUND TRANSITION */}
      <section className="relative min-h-[75vh] lg:min-h-[80vh] flex items-center justify-center bg-[#083238] text-white overflow-hidden">
        {/* Background Overlay Image Loop */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentHeroSlide ? 'opacity-30' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center filter grayscale brightness-90 contrast-110"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-[#083238] via-[#083238]/90 to-[#083238]/70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0B5C66]/30 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 pt-8 lg:pt-12 pb-12 lg:pb-16 text-left w-full">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-5">

              {/* Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-normal tracking-wide leading-[1.1] text-white">
                Precision That Defines <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C9A227] via-amber-200 to-white">
                  Property Value.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl font-sans">
                {COMPANY_DETAILS.heroSubtitle}
              </p>

              {/* Action Buttons with Hover Elevation */}
              <div className="pt-2 flex flex-wrap gap-4 items-center font-mono">
                <button
                  onClick={onOpenValuationModal}
                  className="px-8 py-4 bg-[#0B5C66] hover:bg-[#084850] text-white font-medium text-sm uppercase tracking-wider rounded-xl shadow-2xl flex items-center space-x-2 transition-all hover:scale-105 active:scale-95 border border-[#C9A227]/40 glow-gold"
                >
                  <Calculator className="w-5 h-5 text-[#C9A227]" />
                  <span>Get a Valuation</span>
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium text-sm uppercase tracking-wider rounded-xl backdrop-blur-md border border-white/30 transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
                >
                  <span>Contact Us</span>
                  <Phone className="w-4 h-4 text-[#C9A227]" />
                </button>

                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-4 text-slate-300 hover:text-white font-medium text-sm flex items-center space-x-1 hover:underline transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Institutional Credentials Bar */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-slate-300 font-mono">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                  <span className="font-medium text-white">Licensed VRB Reg. Cap 532</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-[#C9A227]" />
                  <span className="font-medium text-white">ISK Certified Land Economists</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="font-medium text-white">NEMA Accredited Lead Experts</span>
                </div>
              </div>

            </div>

            {/* Right Column: Property Valuation & Handover Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 group bg-[#083238]">
                <img
                  src={keyHandoverImg}
                  alt="House Valuation and Key Handover"
                  className="w-full h-[300px] sm:h-[360px] lg:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#083238] via-transparent to-transparent opacity-85" />
                
                {/* Floating Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#083238]/90 backdrop-blur-md p-3.5 rounded-xl border border-white/15 text-white flex items-center justify-between shadow-2xl">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-mono text-[#C9A227] uppercase tracking-wider font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      Property Valuation & Handover
                    </p>
                    <p className="text-xs font-medium text-slate-200">
                      Certified Valuation & Key Transfer Assurance
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#0B5C66] flex items-center justify-center border border-[#C9A227]/50 flex-shrink-0 shadow-lg">
                    <Key className="w-4 h-4 text-[#C9A227]" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS & KEY METRICS BAR */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 -mt-10 lg:-mt-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-2xl p-6 lg:p-8 border border-slate-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center divide-x-0 md:divide-x divide-slate-100">
          {STATS.map((stat, idx) => (
            <div key={idx} className="space-y-1 p-2">
              <span className="text-2xl lg:text-3xl font-mono font-semibold text-[#0B5C66] block">
                {stat.value}
              </span>
              <span className="text-xs font-mono font-medium text-slate-600 uppercase tracking-wide leading-tight block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT AMOR VALUERS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#0B5C66]">
              <Building2 className="w-5 h-5 text-[#C9A227]" />
              <span className="text-xs font-mono font-medium uppercase tracking-widest text-[#0B5C66]">
                Who We Are
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238] leading-tight">
              A Professionally Registered Valuation & Real Estate Advisory Firm
            </h2>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed font-sans">
              Amor Valuers Limited is a professionally registered valuation and real estate consultancy firm committed to providing reliable, independent, and accurate property and asset valuation services throughout Kenya.
            </p>

            <p className="text-slate-600 text-sm lg:text-base leading-relaxed font-sans">
              Incorporated in 2025, the company has rapidly established itself as a trusted consultancy by delivering high-quality valuation reports, strategic real estate advisory services, and professional consultancy solutions to government agencies, financial institutions, corporate organizations, development partners, legal firms, private investors, and individual property owners.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-3 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg inline-flex items-center space-x-2 transition-colors border border-[#C9A227]/30"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-4 h-4 text-[#C9A227]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src={valuationDocsImg}
                alt="Amor Valuers Property Valuation Documents and Appraisal Plans"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#083238]/80 via-transparent to-transparent" />
              
              {/* Overlay Callout Box */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/95 backdrop-blur-md rounded-xl border border-slate-100 shadow-xl text-xs space-y-1">
                <div className="font-heading font-normal text-[#083238] text-sm">
                  Trusted Experience Across Key Institutions
                </div>
                <p className="text-slate-600 line-clamp-2 font-sans">
                  Delivered key assignments for World Bank, National Irrigation Authority, Ministry of Lands, KPA, KCAA, CA, NHC, KICC, and NEMA.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CORE SERVICES GRID */}
      <section className="bg-slate-100/80 py-16 lg:py-24 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-widest block">
              Professional Capabilities
            </span>
            <h2 className="text-3xl lg:text-4xl font-heading font-normal text-[#083238]">
              Our Core Consultancy & Valuation Services
            </h2>
            <p className="text-slate-600 text-sm font-sans">
              We combine technical excellence, modern valuation methodologies, and local market intelligence to produce objective reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.slice(0, 8).map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200/80 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0B5C66]/10 group-hover:bg-[#0B5C66] text-[#083238] group-hover:text-white flex items-center justify-center transition-colors shadow-inner">
                    <Building2 className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-[#C9A227] block mb-1">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-heading font-normal text-slate-800 group-hover:text-[#0B5C66] transition-colors leading-snug">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-sans">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('services', service.id)}
                    className="text-xs font-mono font-medium text-[#0B5C66] group-hover:text-[#083238] flex items-center space-x-1"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={onOpenValuationModal}
                    className="text-[11px] font-mono font-medium text-slate-500 hover:text-[#0B5C66]"
                  >
                    Quote
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onNavigate('services')}
              className="px-8 py-3.5 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg inline-flex items-center space-x-2 transition-colors border border-[#C9A227]/30"
            >
              <span>Explore All 18+ Services</span>
              <ArrowRight className="w-4 h-4 text-[#C9A227]" />
            </button>
          </div>

        </div>
      </section>

      {/* TRUST INDICATORS SECTION */}
      <TrustIndicators />

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-widest block mb-1">
              Sector Expertise
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
              Industries & Clients We Serve Across Kenya
            </h2>
          </div>
          <button
            onClick={() => onNavigate('industries')}
            className="text-xs font-mono font-medium text-[#0B5C66] hover:underline flex items-center space-x-1"
          >
            <span>View All Industries</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.id}
              onClick={() => onNavigate('industries', ind.id)}
              className="p-5 bg-white rounded-2xl border border-slate-200/80 hover:border-[#0B5C66] shadow-sm hover:shadow-lg transition-all cursor-pointer group space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0B5C66]/10 group-hover:bg-[#0B5C66] text-[#083238] group-hover:text-white flex items-center justify-center transition-colors">
                <Building className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-heading font-normal text-slate-800 group-hover:text-[#0B5C66] transition-colors leading-snug">
                {ind.name}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 font-sans">
                {ind.description}
              </p>
            </div>
          ))}
        </div>

        {/* Client Institutions ticker bar */}
        <div className="p-6 bg-[#083238] text-white rounded-2xl shadow-xl space-y-4 border border-[#C9A227]/30">
          <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider block text-center">
            Recognized Institutional Experience
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-200 font-mono font-medium">
            {CLIENT_INSTITUTIONS.map((inst, idx) => (
              <span key={idx} className="px-3 py-1.5 bg-white/10 rounded-lg border border-white/10">
                {inst}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US - THE AMOR STANDARD */}
      <section className="bg-gradient-to-b from-slate-900 via-[#083238] to-slate-900 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-mono font-bold text-[#C9A227] uppercase tracking-widest px-3.5 py-1 rounded-full bg-white/10 border border-[#C9A227]/30 inline-block">
              The Amor Standard
            </span>
            <h2 className="text-3xl lg:text-5xl font-heading font-normal text-white">
              Why Corporate Clients & Investors Trust Amor Valuers
            </h2>
            <p className="text-slate-300 text-sm font-sans leading-relaxed">
              We uphold uncompromised professional integrity, spatial accuracy, and rigorous IVS compliance for Kenya's leading financial institutions, government ministries, and private equity investors.
            </p>
          </div>

          {/* 8 Operational Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsGrid.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-3 hover:bg-white/10 transition-colors shadow-lg">
                  <div className="w-10 h-10 rounded-xl bg-[#0B5C66] text-white flex items-center justify-center border border-[#C9A227]/40">
                    <Icon className="w-5 h-5 text-[#C9A227]" />
                  </div>
                  <h3 className="text-base font-heading font-normal text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Endorsed Corporate Leaders Spotlight Grid */}
          <div className="space-y-8 pt-6 border-t border-white/10">
            <div className="text-center space-y-2">
              <h3 className="text-xl sm:text-2xl font-heading text-white">
                Trusted by Renowned Corporate Leaders & Institutional Decision-Makers
              </h3>
              <p className="text-xs font-mono text-[#C9A227]">
                Key executives who rely on Amor Valuers Limited for mortgage security, due diligence, and asset valuation:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Willis Misisare',
                  role: 'Senior Credit Risk Manager',
                  org: 'Tier-1 Commercial Banking Group',
                  avatar: willisImg,
                  quote: 'When evaluating multi-million dollar mortgage security portfolios, accuracy is non-negotiable. Willis Misisare and our credit committee rely on Amor Valuers for well-substantiated IVS reports that pass every audit.'
                },
                {
                  name: 'Abel Onyango',
                  role: 'Director of Assets & Infrastructure',
                  org: 'National Infrastructure & Irrigation Authority',
                  avatar: abelImg,
                  quote: 'Amor Valuers delivered a thorough asset valuation and spatial GIS mapping report for our scheme infrastructure on tight deadlines. Abel Onyango and our engineering board commend their precision.'
                },
                {
                  name: 'David Mwangi',
                  role: 'Managing Director',
                  org: 'East Africa Real Estate & Property Partners',
                  avatar: davidImg,
                  quote: 'We retained Amor Valuers for a critical land due diligence audit before acquiring 50 acres in Westlands. David Mwangi and our partners were impressed by their boundary verification speed.'
                },
                {
                  name: 'Susan Karani',
                  role: 'Chief Operations Officer',
                  org: 'Apex Heights Development Group',
                  avatar: susanImg,
                  quote: 'Amor Valuers conducted a full Environmental Impact Assessment for our commercial tower. Susan Karani and our team secured NEMA licensing seamlessly and ahead of schedule.'
                },
                {
                  name: 'Ete Omondi',
                  role: 'General Manager',
                  org: 'Highland Agro-Processing & Industrial Enterprise',
                  avatar: eteImg,
                  quote: 'Prompt, professional, and deeply knowledgeable about market trends across Kisumu and Western Kenya. Ete Omondi and our plant directors found their machinery valuation report indisputable.'
                }
              ].map((leader, i) => (
                <div
                  key={i}
                  className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-4 hover:border-[#C9A227]/50 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1 text-[#C9A227]">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-200 font-sans italic leading-relaxed">
                      "{leader.quote}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 pt-3 border-t border-white/10">
                    <img
                      src={leader.avatar}
                      alt={leader.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#C9A227] shrink-0"
                    />
                    <div className="text-left space-y-0.5">
                      <h4 className="text-sm font-bold font-heading text-white">{leader.name}</h4>
                      <p className="text-[11px] font-mono font-semibold text-[#C9A227]">{leader.role}</p>
                      <p className="text-[11px] text-slate-400 truncate">{leader.org}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('why-us')}
              className="px-8 py-3.5 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg inline-flex items-center space-x-2 transition-colors"
            >
              <span>Discover Our Full Methodologies</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS COMPONENT */}
      <ClientTestimonials onRequestValuation={onOpenValuationModal} />

      {/* 8. FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0B5C66]/10 border border-[#0B5C66]/20">
            <HelpCircle className="w-4 h-4 text-[#0B5C66]" />
            <span className="text-xs font-mono font-bold text-[#0B5C66] uppercase tracking-wider">
              Frequently Asked Questions
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
            Valuation Processes & Regulatory FAQs in Kenya
          </h2>
          <p className="text-slate-600 text-sm font-sans leading-relaxed">
            Transparent answers on property valuation timelines, required land documentation, bank & court recognition, and Valuers Act Cap 532 regulations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all duration-200 hover:border-[#0B5C66]/40"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none bg-slate-50/50 hover:bg-slate-100/60 transition-colors"
                >
                  <span className="font-heading font-normal text-[#083238] text-base sm:text-lg flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#0B5C66]/10 text-[#0B5C66] flex items-center justify-center text-xs font-mono font-bold shrink-0">
                      Q{index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-full bg-slate-200/60 text-[#083238] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 bg-[#0B5C66] text-white' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-slate-600 text-sm font-sans leading-relaxed border-t border-slate-100 bg-white space-y-3">
                    <p className="pl-10">{faq.answer}</p>
                    <div className="pl-10 pt-2 flex items-center gap-2 text-xs font-mono text-[#0B5C66]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Verified under ISK Valuation Standards & Valuers Act Cap 532</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Contact Prompt inside FAQ */}
        <div className="max-w-4xl mx-auto bg-slate-100 rounded-2xl p-6 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-left">
            <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-sm font-heading font-normal text-[#083238]">Have a specific valuation inquiry?</p>
              <p className="text-xs text-slate-600 font-sans">Our senior land economists are online to assist you immediately.</p>
            </div>
          </div>
          <a
            href="https://wa.me/254710157145?text=Hello%20Amor%20Valuers,%20I%20have%20a%20question%20regarding%20property%20valuation."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-mono font-bold uppercase rounded-xl shadow-md transition-all hover:scale-105 shrink-0 flex items-center space-x-2"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* 9. CALL TO ACTION BAR */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-gradient-to-r from-[#083238] via-[#0B5C66] to-[#083238] text-white rounded-3xl p-8 lg:p-14 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#C9A227]/30">
          <div className="space-y-3 max-w-2xl text-center lg:text-left z-10">
            <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider block">
              Immediate Consultation
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-normal leading-tight">
              Need Professional Property Valuation or Advisory Services?
            </h2>
            <p className="text-slate-200 text-sm font-sans">
              Speak with our senior land economists and registered valuers across our Nairobi, Kisumu, Eldoret, and Mombasa offices today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 z-10 w-full lg:w-auto shrink-0 font-mono">
            <button
              onClick={onOpenValuationModal}
              className="px-8 py-4 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-medium text-sm uppercase tracking-wider rounded-xl shadow-xl flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95"
            >
              <Calculator className="w-5 h-5" />
              <span>Request Quote Now</span>
            </button>
            <a
              href="tel:0710157145"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-medium text-sm uppercase tracking-wider rounded-xl border border-white/30 flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-5 h-5 text-[#C9A227]" />
              <span>Call 0710 157 145</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
