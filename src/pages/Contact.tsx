import React, { useState } from 'react';
import { 
  Phone, Mail, MapPin, Clock, Send, CheckCircle2, 
  MessageSquare, Building2, Globe, ShieldCheck 
} from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface ContactProps {
  onNavigate: (route: PageRoute) => void;
  initialOfficeId?: string;
}

export const Contact: React.FC<ContactProps> = ({ onNavigate, initialOfficeId }) => {
  const [selectedOfficeId, setSelectedOfficeId] = useState(initialOfficeId || 'nairobi');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceNeeded: 'Property Valuation',
    officeBranch: 'Nairobi (Headquarters)',
    subject: '',
    message: ''
  });

  const activeOffice = COMPANY_DETAILS.offices.find(o => o.id === selectedOfficeId) || COMPANY_DETAILS.offices[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Amor Valuers Limited,\nI would like to make an inquiry:\nName: ${formData.name}\nPhone: ${formData.phone}\nService Needed: ${formData.serviceNeeded}\nOffice Branch: ${formData.officeBranch}\nSubject: ${formData.subject}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/254710157145?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="Contact Us | Regional Offices Nairobi Kisumu Eldoret Mombasa"
        description="Contact Amor Valuers Limited. Phone: 0710 157 145 / 0711 587 775, Email: amorvaluersltd@gmail.com. Regional offices in Nairobi, Kisumu, Eldoret, and Mombasa."
      />

      {/* Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Phone className="w-4 h-4" />
            <span>Direct Communication</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            Contact Amor Valuers Limited
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Our Senior Registered Valuers and Regional Managers across Nairobi, Kisumu, Eldoret, and Mombasa are available to assist you.
          </p>
        </div>
      </section>

      {/* Top Contact Info Cards */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#083238] text-[#C9A227] flex items-center justify-center border border-[#C9A227]/30">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-heading font-normal text-[#083238]">
              Direct Contact Lines
            </h3>
            <p className="text-xs text-slate-500 font-sans">Speak directly with senior land economists:</p>
            <div className="text-sm font-mono font-semibold text-[#0B5C66] space-y-1">
              <a href="tel:0710157145" className="block hover:underline">0710 157 145</a>
              <a href="tel:0711587775" className="block hover:underline">0711 587 775</a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#0B5C66] text-white flex items-center justify-center border border-[#C9A227]/30">
              <Mail className="w-6 h-6 text-[#C9A227]" />
            </div>
            <h3 className="text-lg font-heading font-normal text-[#083238]">
              Official Email Address
            </h3>
            <p className="text-xs text-slate-500 font-sans">Official RFP and document submissions:</p>
            <a href="mailto:amorvaluersltd@gmail.com" className="text-sm font-mono font-semibold text-[#0B5C66] hover:underline block pt-1">
              amorvaluersltd@gmail.com
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200/80 space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#083238] text-[#C9A227] flex items-center justify-center border border-[#C9A227]/30">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-heading font-normal text-[#083238]">
              Business Operating Hours
            </h3>
            <div className="text-xs text-slate-600 space-y-1 font-sans">
              <p><strong className="font-mono">Mon – Fri:</strong> 8:00 AM – 5:00 PM</p>
              <p><strong className="font-mono">Saturday:</strong> 9:00 AM – 1:00 PM</p>
              <p><strong className="font-mono">Sunday:</strong> Closed</p>
            </div>
          </div>

        </div>
      </section>

      {/* Main Interactive Contact Section & Office Map */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        
        {/* Office Location Switcher Header */}
        <div className="space-y-4 text-center">
          <span className="text-xs font-mono font-medium text-[#0B5C66] uppercase tracking-widest block">
            National Office Locations
          </span>
          <h2 className="text-2xl sm:text-4xl font-heading font-normal text-[#083238]">
            Select a Regional Office Branch
          </h2>
          <div className="flex flex-wrap justify-center gap-2 pt-2 font-mono">
            {COMPANY_DETAILS.offices.map((off) => (
              <button
                key={off.id}
                onClick={() => setSelectedOfficeId(off.id)}
                className={`px-5 py-3 rounded-xl font-medium text-xs uppercase tracking-wider transition-all flex items-center space-x-2 ${
                  selectedOfficeId === off.id
                    ? 'bg-[#083238] text-white shadow-lg border border-[#C9A227]/40'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <MapPin className={`w-4 h-4 ${selectedOfficeId === off.id ? 'text-[#C9A227]' : 'text-slate-400'}`} />
                <span>{off.city} {off.isHeadquarters ? '(HQ)' : ''}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Office Detail & Map Embed */}
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 bg-[#0B5C66]/10 text-[#0B5C66] font-mono font-medium text-xs rounded-full inline-block uppercase">
              {activeOffice.isHeadquarters ? 'Headquarters' : 'Regional Branch'}
            </span>
            <h3 className="text-2xl font-heading font-normal text-[#083238]">
              {activeOffice.city} Branch Office
            </h3>
            <div className="space-y-2 text-xs text-slate-600 font-sans">
              <p><strong className="font-mono text-slate-700">Building:</strong> {activeOffice.building}</p>
              <p><strong className="font-mono text-slate-700">Address:</strong> {activeOffice.address}</p>
              <p><strong className="font-mono text-slate-700">Branch Management:</strong> {activeOffice.manager}</p>
              <p><strong className="font-mono text-slate-700">Phones:</strong> {activeOffice.phone1} / {activeOffice.phone2}</p>
              <p><strong className="font-mono text-slate-700">Email:</strong> {activeOffice.email}</p>
            </div>
            <div className="pt-2 flex gap-2 font-mono">
              <a
                href={`tel:${activeOffice.phone1.replace(/\s+/g, '')}`}
                className="px-4 py-2 bg-[#0B5C66] text-white font-medium text-xs rounded-xl flex items-center gap-1 border border-[#C9A227]/30"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A227]" /> Call Branch
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 h-72 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
            <iframe
              title={`${activeOffice.city} Office Map`}
              src={activeOffice.mapEmbedUrl}
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        {/* Form Grid */}
        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-slate-200/80 max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-heading font-normal text-[#083238]">
              Send Us a Message
            </h3>
            <p className="text-xs text-slate-500 font-sans">
              Fill out the form below and a Senior Valuer will respond within 2 working hours.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-heading font-normal text-slate-800">
                Message Transmitted Successfully!
              </h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto font-sans">
                Thank you, <strong>{formData.name}</strong>. Our team at <strong>{formData.officeBranch}</strong> has received your message and will get back to you shortly.
              </p>
              <div className="flex justify-center gap-3 pt-2 font-mono">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-5 py-2.5 bg-emerald-600 text-white text-xs font-medium rounded-xl flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" /> Send via WhatsApp
                </button>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-slate-100 text-slate-700 text-xs font-medium rounded-xl"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Ochieng"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0710 157 145"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@domain.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Target Regional Branch
                  </label>
                  <select
                    value={formData.officeBranch}
                    onChange={(e) => setFormData({ ...formData, officeBranch: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  >
                    <option value="Nairobi (Headquarters)">Nairobi (Headquarters)</option>
                    <option value="Kisumu Branch">Kisumu Branch</option>
                    <option value="Eldoret Branch">Eldoret Branch</option>
                    <option value="Mombasa Branch">Mombasa Branch</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Service Needed
                  </label>
                  <select
                    value={formData.serviceNeeded}
                    onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  >
                    <option value="Property Valuation">Property Valuation</option>
                    <option value="Asset Valuation">Asset Valuation & Tagging</option>
                    <option value="NEMA EIA Study">NEMA EIA & Environmental Audit</option>
                    <option value="Resettlement Action Plan">Resettlement Action Plan (RAP)</option>
                    <option value="Due Diligence Search">Land Due Diligence Search</option>
                    <option value="Estate Management">Estate & Property Management</option>
                    <option value="General Consultancy">General Consultancy / Advisory</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Mortgage Valuation Quote for Eldoret Property"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-slate-700 uppercase tracking-wide mb-1">
                  Your Message / RFP Specs *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide property location, estimated acreage, or deadline specifications..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-[#0B5C66]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 font-mono">
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-xl flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" /> Send via WhatsApp
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-[#083238] hover:bg-[#0B5C66] text-white font-medium text-xs rounded-xl shadow-lg flex items-center gap-2 border border-[#C9A227]/30 transition-colors"
                >
                  <Send className="w-4 h-4 text-[#C9A227]" /> Submit Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
