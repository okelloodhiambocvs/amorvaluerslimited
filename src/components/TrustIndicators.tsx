import React from 'react';
import { ShieldCheck, Landmark, Globe, Leaf, Building2, MapPin, CheckCircle2 } from 'lucide-react';

export const TrustIndicators: React.FC = () => {
  const trustItems = [
    {
      code: 'VRB · Cap 532',
      title: 'Valuers Registration Board',
      desc: 'Full statutory registration and active practicing certificates under the Laws of Kenya.',
      accent: '#01465A',
      Icon: ShieldCheck,
      verification: 'Licensed Statutory Practice'
    },
    {
      code: 'ISK · VEMS Chapter',
      title: 'Institution of Surveyors of Kenya',
      desc: 'Corporate member firm bound by the ISK Code of Conduct, Ethics, and professional oversight.',
      accent: '#C68B0A',
      Icon: Landmark,
      verification: 'Registered Corporate Member'
    },
    {
      code: 'IVSC · RICS · IFRS 16',
      title: 'International Valuation Standards',
      desc: 'Valuation modeling aligned with global IVS, RICS Red Book, and balance-sheet reporting norms.',
      accent: '#0A6C82',
      Icon: Globe,
      verification: 'Audit & IFRS Ready'
    },
    {
      code: 'NEMA · EMCA Cap 387',
      title: 'NEMA Certified Lead Experts',
      desc: 'Accredited environmental experts for statutory EIA studies, audits, and social safeguards.',
      accent: '#01465A',
      Icon: Leaf,
      verification: 'Active NEMA Lead License'
    },
    {
      code: 'Tier-1 Lending Panels',
      title: 'Empanelled Banking Partners',
      desc: 'Approved valuation panel member for commercial banks, mortgage lenders, and SACCO credit committees.',
      accent: '#C68B0A',
      Icon: Building2,
      verification: 'Credit-Committee Recognized'
    },
    {
      code: '4 Regional Hubs',
      title: 'Nationwide 47-County Coverage',
      desc: 'Operational offices in Nairobi, Kisumu, Eldoret, and Mombasa for rapid nationwide deployment.',
      accent: '#0A6C82',
      Icon: MapPin,
      verification: 'Rapid County Dispatch'
    }
  ];

  return (
    <section className="py-10 lg:py-12 bg-[#F4F7F8]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        {/* Structured Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#C68B0A]">
              Statutory & Global Governance
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A] leading-tight">
              Built on Uncompromising Regulatory Standards & Trust
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Every valuation and advisory dossier undergoes dual-tier peer review and complies strictly with Kenyan law and international reporting standards.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-semibold text-[#01465A]">
              Valuers Act Cap 532
            </span>
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-semibold text-[#01465A]">
              EMCA Cap 387
            </span>
            <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs font-semibold text-[#01465A]">
              IVSC · IFRS 16
            </span>
          </div>
        </div>

        {/* 6 Regulatory & Governance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustItems.map((item, idx) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Colored Top Accent Strip */}
                  <div className="h-1.5 w-full" style={{ backgroundColor: item.accent }} />

                  <div className="p-6 space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${item.accent}12`, color: item.accent }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: item.accent }}
                      >
                        {item.code}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-heading font-semibold text-[#01465A] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-3 bg-slate-50/70 border-t border-slate-100 flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" style={{ color: item.accent }} />
                  <span>{item.verification}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
