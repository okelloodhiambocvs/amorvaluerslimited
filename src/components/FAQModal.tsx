import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { FAQS } from '../data/companyData';

interface FAQModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FAQModal: React.FC<FAQModalProps> = ({ isOpen, onClose }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white w-full max-w-3xl max-h-[88vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden my-auto">
        {/* Header */}
        <div className="bg-[#01465A] text-white px-6 py-4 flex items-center justify-between border-b-2 border-[#C68B0A]">
          <div>
            <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-white">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-xs text-slate-200">
              Valuation processes, required documents, turnaround times, and standards in Kenya.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            title="Close FAQs"
            aria-label="Close FAQs"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* FAQ List */}
        <div className="p-6 overflow-y-auto divide-y divide-slate-200 flex-1">
          {FAQS.map((faq, idx) => {
            const isExpanded = openIndex === idx;
            return (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setOpenIndex(isExpanded ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4 py-1 focus:outline-none group"
                >
                  <span className="text-sm font-medium text-[#01465A] group-hover:text-[#C68B0A] transition-colors">
                    {faq.question}
                  </span>
                  {isExpanded ? (
                    <Minus className="w-4 h-4 text-[#01465A] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-slate-500 group-hover:text-[#01465A] shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#01465A] hover:bg-[#013646] text-white text-xs font-medium rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
