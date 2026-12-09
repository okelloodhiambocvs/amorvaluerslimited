import React from 'react';
import { ShieldCheck, Award, Globe, Leaf, Landmark, MapPin } from 'lucide-react';

export const TrustIndicators: React.FC = () => {
  const trustItems = [
    {
      num: '01',
      title: 'Valuers Registration Board (VRB)',
      subtitle: 'Valuers Act Cap 532 Registered',
      desc: 'Full regulatory compliance and licensed practicing certificates under the Laws of Kenya.',
      color: '#01465A',
      Icon: ShieldCheck
    },
    {
      num: '02',
      title: 'Institution of Surveyors of Kenya (ISK)',
      subtitle: 'Corporate Member Firm',
      desc: 'Adherence to ISK Professional Code of Conduct, Ethics, and Continuous Professional Development.',
      color: '#C68B0A',
      Icon: Award
    },
    {
      num: '03',
      title: 'International Valuation Standards (IVS)',
      subtitle: 'Global Valuation Governance',
      desc: 'Methodologies prepared in accordance with IVSC, RICS Red Book, and IFRS 16 guidelines.',
      color: '#0A6C82',
      Icon: Globe
    },
    {
      num: '04',
      title: 'NEMA Certified Lead Experts',
      subtitle: 'EMCA Cap 387 Environmental Practice',
      desc: 'Licensed environmental experts for ESIA, RAP studies, and strategic environmental audits.',
      color: '#01465A',
      Icon: Leaf
    },
    {
      num: '05',
      title: 'Empanelled Banking Partners',
      subtitle: 'Major Commercial Bank Approval',
      desc: 'Trusted valuation provider for leading financial institutions, SACCOs, and credit committees.',
      color: '#C68B0A',
      Icon: Landmark
    },
    {
      num: '06',
      title: 'Nationwide 47-County Presence',
      subtitle: 'Nairobi, Kisumu, Eldoret & Mombasa',
      desc: 'Rapid physical deployment across urban and rural counties with zero mobilization latency.',
      color: '#0A6C82',
      Icon: MapPin
    }
  ];

  return (
    <section className="py-8 lg:py-10 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#01465A]">
            Built on Uncompromising Regulatory Standards & Trust
          </h2>
          <p className="text-slate-600 text-base">
            Every valuation and advisory report issued by Amor Valuers Limited complies strictly with statutory acts, international valuation benchmarks, and environmental standards.
          </p>
        </div>

        {/* Creative Mirrored Flowchart-Inspired Cards (Top-Left Curved Tab + Bottom-Left Frame) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustItems.map((item) => {
            const IconComponent = item.Icon;
            return (
              <div
                key={item.num}
                className="relative rounded-2xl p-1 pl-3 pb-1.5 shadow-sm flex flex-col"
                style={{ backgroundColor: item.color }}
              >
                <div className="relative bg-white rounded-xl p-5 flex-1 flex flex-col overflow-hidden">
                  {/* Curved Top-Left Colored Tab */}
                  <svg
                    viewBox="0 0 112 68"
                    className="absolute -top-0.5 -left-0.5 w-24 h-14 pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 0 0 L 112 0 C 96 0 86 18 68 26 C 42 36 34 68 0 68 Z"
                      fill={item.color}
                    />
                  </svg>

                  {/* Outlined Numeral inside Top-Left Tab */}
                  <span
                    className="absolute top-2 left-3 text-2xl font-extrabold tracking-tight leading-none select-none pointer-events-none tabular-nums"
                    style={{
                      WebkitTextStroke: '1.35px #FFFFFF',
                      color: 'transparent'
                    }}
                  >
                    {item.num}
                  </span>

                  {/* Top-Right Icon */}
                  <div className="h-10 flex items-start justify-end">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center border"
                      style={{ borderColor: `${item.color}40`, color: item.color }}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="space-y-1 pt-2">
                    <h3 className="text-lg font-heading font-semibold text-[#01465A] leading-snug">
                      {item.title}
                    </h3>
                    <div className="text-sm font-medium text-[#C68B0A]">
                      {item.subtitle}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed pt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
