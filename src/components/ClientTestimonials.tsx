import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, ShieldCheck, Building2, Award, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/companyData';

interface ClientTestimonialsProps {
  onRequestValuation?: () => void;
}

export const ClientTestimonials: React.FC<ClientTestimonialsProps> = ({ onRequestValuation }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const sectors = ['All', 'Banking', 'Government', 'Infrastructure', 'Private Equity', 'Environmental & NEMA'];

  const filteredTestimonials = selectedSector === 'All'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.sector.toLowerCase().includes(selectedSector.toLowerCase()));

  const currentTestimonial = filteredTestimonials[currentIndex % filteredTestimonials.length] || TESTIMONIALS[0];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? filteredTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % filteredTestimonials.length);
  };

  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-4 lg:px-8 space-y-10">
      
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#0B5C66]/10 border border-[#0B5C66]/20">
          <Award className="w-4 h-4 text-[#0B5C66]" />
          <span className="text-xs font-mono font-bold text-[#0B5C66] uppercase tracking-wider">
            Verified Client Endorsements & Social Proof
          </span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
          What Financial Institutions & Key Clients Say
        </h2>
        <p className="text-slate-600 text-sm font-sans leading-relaxed">
          Trusted by Kenya's leading tier-1 commercial banks, government ministries, infrastructure agencies, and corporate real estate funds for rigorous, IVS-compliant property valuations.
        </p>
      </div>

      {/* Sector Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 font-mono">
        {sectors.map(sector => (
          <button
            key={sector}
            onClick={() => {
              setSelectedSector(sector);
              setCurrentIndex(0);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 border ${
              selectedSector === sector
                ? 'bg-[#083238] text-white border-[#C9A227] shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-[#083238]'
            }`}
          >
            {sector}
          </button>
        ))}
      </div>

      {/* Main Spotlight Testimonial Card */}
      <div className="bg-gradient-to-br from-[#083238] via-[#0B5C66] to-[#083238] text-white rounded-3xl p-8 lg:p-12 shadow-2xl relative border border-[#C9A227]/30 overflow-hidden">
        
        {/* Background Decorative Quote Watermark */}
        <Quote className="absolute right-6 bottom-4 w-48 h-48 text-white/5 pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          
          {/* Top Bar: Sector Badge & Star Rating */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C9A227]">
                {currentTestimonial.sector} Sector Endorsement
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              {[...Array(currentTestimonial.rating || 5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-[#C9A227] fill-current" />
              ))}
              <span className="text-xs font-mono text-slate-300 ml-2 font-semibold">5.0 / 5.0</span>
            </div>
          </div>

          {/* Quote Body */}
          <blockquote className="text-lg sm:text-xl lg:text-2xl font-heading font-normal text-slate-100 italic leading-relaxed text-left">
            "{currentTestimonial.quote}"
          </blockquote>

          {/* Author Details & Carousel Controls */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-4">
              {currentTestimonial.avatar && (
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#C9A227] shadow-lg shrink-0"
                />
              )}
              <div className="space-y-0.5 text-left">
                <div className="font-heading font-normal text-white text-base sm:text-lg">
                  {currentTestimonial.author}
                </div>
                <div className="text-xs font-mono text-[#C9A227] font-semibold">
                  {currentTestimonial.role}
                </div>
                <div className="text-xs text-slate-300 font-sans">
                  {currentTestimonial.organization}
                </div>
              </div>
            </div>

            {/* Navigation Arrows & Counter */}
            <div className="flex items-center space-x-3 self-end sm:self-auto font-mono">
              <span className="text-xs text-slate-300 mr-2">
                {currentIndex + 1} / {filteredTestimonials.length}
              </span>
              <button
                onClick={handlePrev}
                className="p-3 rounded-full bg-white/10 hover:bg-[#C9A227] hover:text-slate-900 text-white transition-all border border-white/20 active:scale-95"
                title="Previous Endorsement"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-white/10 hover:bg-[#C9A227] hover:text-slate-900 text-white transition-all border border-white/20 active:scale-95"
                title="Next Endorsement"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Grid of Other Testimonial Quotes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {filteredTestimonials.map((t, idx) => (
          <div
            key={t.id}
            onClick={() => setCurrentIndex(idx)}
            className={`p-6 rounded-2xl bg-white border transition-all duration-300 cursor-pointer text-left space-y-4 ${
              currentIndex % filteredTestimonials.length === idx
                ? 'border-[#0B5C66] ring-2 ring-[#0B5C66]/20 shadow-xl bg-teal-50/30'
                : 'border-slate-200 hover:border-[#0B5C66]/40 hover:shadow-md'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-md bg-[#083238]/10 text-[#083238]">
                {t.sector}
              </span>
              <div className="flex text-[#C9A227]">
                {[...Array(t.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-700 font-sans leading-relaxed line-clamp-3 italic">
              "{t.quote}"
            </p>

            <div className="pt-2 border-t border-slate-100 space-y-0.5">
              <p className="text-xs font-bold text-[#083238] font-heading">{t.author}</p>
              <p className="text-[11px] text-slate-500 font-mono truncate">{t.organization}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Social Proof Trust Bar */}
      <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200 flex flex-wrap items-center justify-around gap-6 text-center">
        <div className="space-y-0.5">
          <p className="text-xl sm:text-2xl font-bold font-heading text-[#083238]">100%</p>
          <p className="text-xs text-slate-600 font-mono">Bank Panel Audit Pass Rate</p>
        </div>
        <div className="w-px h-8 bg-slate-300 hidden sm:block" />
        <div className="space-y-0.5">
          <p className="text-xl sm:text-2xl font-bold font-heading text-[#083238]">47 Counties</p>
          <p className="text-xs text-slate-600 font-mono">Nationwide Coverage in Kenya</p>
        </div>
        <div className="w-px h-8 bg-slate-300 hidden sm:block" />
        <div className="space-y-0.5">
          <p className="text-xl sm:text-2xl font-bold font-heading text-[#083238]">Cap 532</p>
          <p className="text-xs text-slate-600 font-mono">Valuers Registration Board Compliant</p>
        </div>
      </div>

    </section>
  );
};
