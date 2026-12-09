import React, { useState, useEffect } from 'react';
import { Phone, Mail, Send, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface ContactProps {
  onNavigate: (route: PageRoute) => void;
  initialOfficeId?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialOfficeId }) => {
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

  useEffect(() => {
    if (initialOfficeId) {
      setSelectedOfficeId(initialOfficeId);
    }
  }, [initialOfficeId]);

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
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Contact Us | Regional Offices Nairobi Kisumu Eldoret Mombasa"
        description="Contact Amor Valuers Limited. Phone: 0710 157 145 / 0711 587 775, Email: amorvaluersltd@gmail.com. Regional offices in Nairobi, Kisumu, Eldoret, and Mombasa."
      />

      {/* Header Banner */}
      <section className="bg-[#054457] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            Contact Amor Valuers Limited
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Our Senior Registered Valuers and Regional Managers across Nairobi, Kisumu, Eldoret, and Mombasa are available to assist you.
          </p>
        </div>
      </section>

      {/* Top Contact Info — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h2 className="text-xl font-heading font-normal text-[#054457]">
              Direct Contact Lines
            </h2>
            <p className="text-sm text-slate-600">Speak directly with senior land economists:</p>
            <div className="text-base font-medium text-[#054457] space-y-1">
              <a href="tel:0710157145" className="block hover:text-[#C68B0A] hover:underline">0710 157 145</a>
              <a href="tel:0711587775" className="block hover:text-[#C68B0A] hover:underline">0711 587 775</a>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-heading font-normal text-[#054457]">
              Official Email Address
            </h2>
            <p className="text-sm text-slate-600">Official RFP and document submissions:</p>
            <a href="mailto:amorvaluersltd@gmail.com" className="text-base font-medium text-[#054457] hover:text-[#C68B0A] hover:underline block">
              amorvaluersltd@gmail.com
            </a>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-heading font-normal text-[#054457]">
              Business Operating Hours
            </h2>
            <div className="text-sm text-slate-600 space-y-1">
              <p><strong className="text-slate-800">Mon – Fri:</strong> 8:00 AM – 5:00 PM</p>
              <p><strong className="text-slate-800">Saturday:</strong> 9:00 AM – 1:00 PM</p>
              <p><strong className="text-slate-800">Sunday:</strong> Closed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Office Locations & Map — LOGO DEEP TEAL/GREEN */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-normal text-white">
              Select a Regional Office Branch
            </h2>
            <div className="flex flex-wrap gap-2">
              {COMPANY_DETAILS.offices.map((off) => (
                <button
                  key={off.id}
                  onClick={() => setSelectedOfficeId(off.id)}
                  className={`px-4 py-2 rounded-md font-medium text-xs transition-colors ${
                    selectedOfficeId === off.id
                      ? 'bg-[#C68B0A] text-white'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  {off.city} {off.isHeadquarters ? '(HQ)' : ''}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/10 p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-sm font-medium text-[#F6C453] block">
                {activeOffice.isHeadquarters ? 'Headquarters' : 'Regional Branch'}
              </span>
              <h3 className="text-2xl font-heading font-normal text-white">
                {activeOffice.city} Branch Office
              </h3>
              <div className="space-y-1.5 text-sm text-slate-200">
                <p><strong className="text-white">Building:</strong> {activeOffice.building}</p>
                <p><strong className="text-white">Address:</strong> {activeOffice.address}</p>
                <p><strong className="text-white">Branch Management:</strong> {activeOffice.manager}</p>
                <p><strong className="text-white">Phones:</strong> {activeOffice.phone1} / {activeOffice.phone2}</p>
                <p><strong className="text-white">Email:</strong> {activeOffice.email}</p>
              </div>
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={`tel:${activeOffice.phone1.replace(/\s+/g, '')}`}
                  className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Branch</span>
                </a>
                <a
                  href={`mailto:${activeOffice.email}`}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-[#054457] font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#054457]" />
                  <span>Email Branch</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 h-72 overflow-hidden">
              <iframe
                title={`${activeOffice.city} Office Map`}
                src={activeOffice.mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="bg-slate-50/80 p-6 lg:p-10 max-w-4xl space-y-6">
          <div className="space-y-1">
            <h3 className="text-2xl font-heading font-normal text-[#054457]">
              Send Us a Message
            </h3>
            <p className="text-sm text-slate-600">
              Fill out the form below and a Senior Valuer will respond within 2 working hours.
            </p>
          </div>

          {submitted ? (
            <div className="py-6 space-y-4">
              <h4 className="text-xl font-heading font-normal text-[#054457]">
                Message Transmitted Successfully
              </h4>
              <p className="text-sm text-slate-600 max-w-md">
                Thank you, <strong>{formData.name}</strong>. Our team at <strong>{formData.officeBranch}</strong> has received your message and will get back to you shortly.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-medium rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-md transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Ochieng"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0710 157 145"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@domain.com"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Target Regional Branch
                  </label>
                  <select
                    value={formData.officeBranch}
                    onChange={(e) => setFormData({ ...formData, officeBranch: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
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
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Service Needed
                  </label>
                  <select
                    value={formData.serviceNeeded}
                    onChange={(e) => setFormData({ ...formData, serviceNeeded: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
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
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Mortgage Valuation Quote for Eldoret Property"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Your Message / Specs *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide property location, estimated acreage, or deadline specifications..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-[#054457]"
                />
              </div>

              <div className="pt-2 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#C68B0A]" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </form>
          )}
          </div>
        </div>
      </section>
    </div>
  );
};
