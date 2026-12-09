import React, { useState } from 'react';
import { X, Send, MessageSquare, PhoneCall } from 'lucide-react';
import { ValuationFormInput } from '../types';
import {
  sanitizeTextInput,
  sanitizePhoneInput,
  sanitizeStrictSubmit,
  isValidEmail,
  isValidPhone
} from '../utils/sanitize';

interface ValuationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ValuationModal: React.FC<ValuationModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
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
    const cleanName = sanitizeStrictSubmit(formData.fullName, 120);
    const cleanEmail = sanitizeStrictSubmit(formData.email, 254);
    const cleanPhone = sanitizePhoneInput(formData.phone);
    const cleanLocation = sanitizeStrictSubmit(formData.location, 120);

    if (!cleanName || cleanName.length < 2) {
      setErrorMsg('Please enter a valid full name or company name.');
      return;
    }
    if (!isValidPhone(cleanPhone)) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!cleanLocation) {
      setErrorMsg('Please specify the property location or county.');
      return;
    }

    setErrorMsg('');
    setFormData(prev => ({
      ...prev,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      location: cleanLocation,
      message: sanitizeStrictSubmit(prev.message, 1000)
    }));
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello Amor Valuers Limited,\nI would like to request a valuation quote:\nName: ${sanitizeStrictSubmit(formData.fullName, 120)}\nPhone: ${sanitizePhoneInput(formData.phone)}\nProperty Type: ${formData.propertyType}\nLocation: ${sanitizeStrictSubmit(formData.location, 120)}\nPurpose: ${formData.purpose}\nBranch: ${formData.officeBranch}\nDetails: ${sanitizeStrictSubmit(formData.message, 1000)}`
    );
    window.open(`https://wa.me/254710157145?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-200 my-8">
        {/* Header */}
        <div className="bg-[#01465A] text-white p-5 relative border-b-2 border-[#C68B0A]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-slate-200 hover:text-white rounded-md hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-white">
              REQUEST A VALUATION QUOTE
            </h3>
            <p className="text-xs text-slate-200 mt-1">
              Receive an official valuation quote from our registered valuers and land economists.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <h4 className="text-xl font-heading font-bold uppercase text-[#01465A]">
                INQUIRY RECEIVED
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-[#01465A]">{formData.fullName}</span>. A Senior Land Economist from our <span className="font-semibold text-[#01465A]">{formData.officeBranch}</span> office will review your specs and contact you within 2 business hours.
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 text-left text-xs space-y-1 text-slate-600 max-w-md mx-auto">
                <p><strong>Property Type:</strong> {formData.propertyType}</p>
                <p><strong>Location:</strong> {formData.location}</p>
                <p><strong>Purpose:</strong> {formData.purpose}</p>
                <p><strong>Reference Contact:</strong> {formData.phone} | {formData.email}</p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center pt-1">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-md transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="px-3 py-2 bg-red-50 border border-red-200 text-red-700 text-xs rounded-md">
                  {errorMsg}
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name / Company Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: sanitizeTextInput(e.target.value, 120) })}
                    placeholder="e.g. Jane Kamau"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#01465A] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={20}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: sanitizePhoneInput(e.target.value) })}
                    placeholder="e.g. 0712 345 678"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#01465A] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: sanitizeTextInput(e.target.value, 254) })}
                    placeholder="e.g. client@company.co.ke"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#01465A] focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Preferred Office Branch
                  </label>
                  <select
                    value={formData.officeBranch}
                    onChange={(e) => setFormData({ ...formData, officeBranch: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#054457] focus:bg-white transition-colors"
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Property Type
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#054457] focus:bg-white transition-colors"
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Valuation Purpose
                  </label>
                  <select
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#054457] focus:bg-white transition-colors"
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Location / County
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: sanitizeTextInput(e.target.value, 120) })}
                    placeholder="e.g. Westlands / Eldoret"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#01465A] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Additional Details / Instructions
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: sanitizeTextInput(e.target.value, 1000) })}
                  placeholder="Provide property title deed number, estimated acreage, or deadline constraints..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#01465A] focus:bg-white transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-wrap gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleWhatsAppRedirect}
                  className="px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md inline-flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5 text-[#C68B0A]" />
                  <span>Submit Request</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex flex-wrap justify-between items-center text-xs text-slate-600">
          <span>Need immediate phone assistance?</span>
          <div className="font-medium text-[#054457] flex items-center gap-2">
            <PhoneCall className="w-3.5 h-3.5 text-[#C68B0A]" />
            <a href="tel:0710157145" className="hover:underline">0710 157 145</a>
            <span>|</span>
            <a href="tel:0711587775" className="hover:underline">0711 587 775</a>
          </div>
        </div>
      </div>
    </div>
  );
};
