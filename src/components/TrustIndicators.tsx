import React from 'react';

export const TrustIndicators: React.FC = () => {
  const trustItems = [
    {
      code: 'VRB · Cap 532',
      title: 'Valuers Registration Board',
      desc: 'Full statutory registration and active practicing certificates under the Laws of Kenya.'
    },
    {
      code: 'ISK · VEMS Chapter',
      title: 'Institution of Surveyors of Kenya',
      desc: 'Corporate member firm bound by the ISK Code of Conduct, Ethics, and professional oversight.'
    },
    {
      code: 'IVSC · RICS · IFRS 16',
      title: 'International Valuation Standards',
      desc: 'Valuation modeling aligned with global IVS, RICS Red Book, and balance-sheet reporting norms.'
    },
    {
      code: 'NEMA · EMCA Cap 387',
      title: 'NEMA Certified Lead Experts',
      desc: 'Accredited environmental experts for statutory EIA studies, audits, and social safeguards.'
    },
    {
      code: 'Tier-1 Lending Panels',
      title: 'Empanelled Banking Partners',
      desc: 'Approved valuation panel member for commercial banks, mortgage lenders, and SACCO credit committees.'
    },
    {
      code: '4 Regional Hubs',
      title: 'Nationwide 47-County Coverage',
      desc: 'Operational offices in Nairobi, Kisumu, Eldoret, and Mombasa for rapid nationwide deployment.'
    }
  ];

  return (
    <section className="py-10 lg:py-12 bg-slate-50/80">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Editorial Anchor */}
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C68B0A]">
            Statutory & Global Governance
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A] leading-tight">
            Built on Uncompromising Regulatory Standards & Trust
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Every valuation and advisory dossier issued by Amor Valuers Limited undergoes dual-tier peer review and complies strictly with Kenyan statutes, international valuation benchmarks, and environmental legislation.
          </p>

          <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-[#01465A]">
            <span>Valuers Act Cap 532</span>
            <span aria-hidden="true" className="text-[#C68B0A]">·</span>
            <span>EMCA Cap 387</span>
            <span aria-hidden="true" className="text-[#C68B0A]">·</span>
            <span>IVSC Standards</span>
          </div>
        </div>

        {/* Right Architectural Index Grid (Distinct from the flowchart below) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {trustItems.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#C68B0A]">
                {item.code}
              </div>
              <h3 className="text-lg font-heading font-semibold text-[#01465A] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
