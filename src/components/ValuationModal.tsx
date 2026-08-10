import React, { useState } from 'react';
import { X, CheckCircle2, Calculator, Send, MessageSquare, PhoneCall, Building2 } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/companyData';
import { ValuationFormInput } from '../types';

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValuationModal: React.FC<ValuationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<ValuationFormInput>({
    fullName: '',
    email: '',
    phone: '',
    propertyType: 'Commercial Property',
    location: 'Nairobi',
    purpose: 'Mortgage / Loan Security',
    estimatedSize: '0.5 Acres / Building',
    officeBranch: 'Nairobi (Headquarters)',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Amor Valuers Limited,\nI would like to request a valuation quote:\nName: ${formData.fullName}\nPhone: ${formData.phone}\nProperty Type: ${formData.propertyType}\nLocation: ${formData.location}\nPurpose: ${formData.purpose}\nBranch: ${formData.officeBranch}\nDetails: ${formData.message}`
    );
    window.open(`https://wa.me/254710157145?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-8">
        {/* Header */}
        <div className="bg-[#083238] text-white p-6 relative border-b-2 border-[#C9A227]">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-300 hover:text-white rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-[#0B5C66] text-white rounded-xl shadow-lg border border-[#C9A227]/40">
              <Calculator className="w-6 h-6 text-[#C9A227]" />
            </div>
            <div>
              <span className="text-xs font-mono font-medium text-[#C9A227] uppercase tracking-wider">
                Amor Valuers Limited
              </span>
              <h3 className="text-xl font-heading font-normal">Request Valuation & Advisory Quote</h3>
            </div>
          </div>
          <p className="text-xs text-slate-300 mt-2 font-sans">
            Get an official, legally defensible valuation quote backed by VRB Registered Valuers & Land Economists.
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-heading font-normal text-slate-800">
                Inquiry Received Successfully!
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#083238]">{formData.fullName}</span>. A Senior Land Economist from our <span className="font-semibold text-[#0B5C66]">{formData.officeBranch}</span> office will review your specs and contact you within 2 business hours.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-left text-xs space-y-1.5 text-slate-600 max-w-md mx-auto">
                <p><strong>Property Type:</strong> {formData.propertyType}</p>
                <p><strong>Location:</strong> {formData.location}</p>
                <p><strong>Purpose:</strong> {formData.purpose}</p>
                <p><strong>Reference Contact:</strong> {formData.phone} | {formData.email}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4" /> Send directly via WhatsApp
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Full Name / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Dr. Jane Kamau / Apex Devs"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0712 345 678"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. client@company.co.ke"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Preferred Office Branch
                  </label>
                  <select
                    value={formData.officeBranch}
                    onChange={(e) => setFormData({ ...formData, officeBranch: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  >
                    <option value="Nairobi (Headquarters)">Nairobi (Headquarters)</option>
                    <option value="Kisumu Regional Office">Kisumu Regional Office</option>
                    <option value="Eldoret Regional Office">Eldoret Regional Office</option>
                    <option value="Mombasa Regional Office">Mombasa Regional Office</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Property Type
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  >
                    <option value="Residential Building / Apartment">Residential Building</option>
                    <option value="Commercial Office / Retail Tower">Commercial Tower</option>
                    <option value="Industrial Park / Warehousing">Industrial Park</option>
                    <option value="Plant & Machinery / Equipment">Plant & Machinery</option>
                    <option value="Agricultural Land / Farm Infrastructure">Agricultural Farm</option>
                    <option value="Institutional / Hospital / Hotel">Institutional / Resort</option>
                    <option value="Vacant Plot / Development Parcel">Vacant Land Parcel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Valuation Purpose
                  </label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  >
                    <option value="Mortgage / Loan Security">Mortgage / Loan Security</option>
                    <option value="Financial Audit & Balance Sheet (IFRS)">Financial Audit (IFRS)</option>
                    <option value="Insurance Reinstatement">Insurance Reinstatement</option>
                    <option value="NEMA EIA / Environmental Study">NEMA EIA / Environmental</option>
                    <option value="Compulsory Acquisition / NLC">Compulsory Acquisition</option>
                    <option value="Due Diligence & Title Search">Due Diligence Audit</option>
                    <option value="Sale / Purchase Advisory">Sale / Purchase Advisory</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                    Location / County
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Westlands / Eldoret Town"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1">
                  Additional Details / Specific Instructions
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Provide property title deed number, estimated land acreage, or deadline constraints..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-[#0B5C66] focus:bg-white transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="text-xs text-slate-500 flex items-center gap-1">
                  <Building2 className="w-4 h-4 text-[#C9A227]" />
                  <span>Licensed by Valuers Registration Board (VRB)</span>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleWhatsAppRedirect}
                    className="flex-1 sm:flex-initial px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" /> WhatsApp
                  </button>
                  <button
                    type="submit"
                    className="flex-1 sm:flex-initial px-6 py-2.5 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg transition-colors border border-[#C9A227]/30"
                  >
                    <Send className="w-4 h-4 text-[#C9A227]" /> Submit Request
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 p-4 border-t border-slate-100 flex flex-wrap justify-between items-center text-xs text-slate-500">
          <span>Need immediate phone assistance?</span>
          <div className="font-bold text-[#083238] flex items-center gap-2">
            <PhoneCall className="w-3.5 h-3.5 text-[#0B5C66]" />
            <a href="tel:0710157145" className="hover:underline">0710 157 145</a>
            <span>|</span>
            <a href="tel:0711587775" className="hover:underline">0711 587 775</a>
          </div>
        </div>
      </div>
    </div>
  );
};
