import React from 'react';
import { ShieldCheck, Award, FileCheck, CheckCircle2, Building2, MapPin, Scale, Lock } from 'lucide-react';

export const TrustIndicators: React.FC = () => {
  const trustItems = [
    {
      title: 'Valuers Registration Board (VRB)',
      subtitle: 'Valuers Act Cap 532 Registered',
      desc: 'Full regulatory compliance and licensed practicing certificates under the Laws of Kenya.',
      icon: Award
    },
    {
      title: 'Institution of Surveyors of Kenya (ISK)',
      subtitle: 'Corporate Member Firm',
      desc: 'Adherence to ISK Professional Code of Conduct, Ethics, and Continuous Professional Development.',
      icon: ShieldCheck
    },
    {
      title: 'International Valuation Standards (IVS)',
      subtitle: 'Global Valuation Governance',
      desc: 'Methodologies prepared in accordance with IVSC, RICS Red Book, and IFRS 16 guidelines.',
      icon: Scale
    },
    {
      title: 'NEMA Certified Lead Experts',
      subtitle: 'EMCA Cap 387 Environmental Practice',
      desc: 'Licensed environmental experts for ESIA, RAP studies, and strategic environmental audits.',
      icon: FileCheck
    },
    {
      title: 'Empanelled Banking Partners',
      subtitle: 'Major Commercial Bank Approval',
      desc: 'Trusted valuation provider for leading financial institutions, SACCOs, and credit committees.',
      icon: Building2
    },
    {
      title: 'Nationwide 47-County Presence',
      subtitle: 'Nairobi, Kisumu, Eldoret & Mombasa',
      desc: 'Rapid physical deployment across urban and rural counties with zero mobilization latency.',
      icon: MapPin
    }
  ];

  return (
    <section className="bg-slate-50 py-12 lg:py-16 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 text-[#0B5C66] text-xs font-mono font-medium uppercase tracking-wider bg-[#0B5C66]/10 px-3 py-1 rounded-full">
            <Lock className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Regulatory & Accreditation Framework</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-normal text-[#083238]">
            Built on Uncompromising Regulatory Standards & Trust
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm">
            Every valuation and advisory report issued by Amor Valuers Limited complies strictly with statutory acts, international valuation benchmarks, and environmental standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:border-[#C9A227]/50 hover:shadow-md transition-all flex items-start space-x-4"
              >
                <div className="p-3 rounded-xl bg-[#083238] text-[#C9A227] shrink-0 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-heading font-normal text-[#083238]">
                    {item.title}
                  </h3>
                  <div className="text-[11px] font-mono font-medium text-[#0B5C66]">
                    {item.subtitle}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed pt-1">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
