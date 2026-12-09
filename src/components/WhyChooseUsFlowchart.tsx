import React from 'react';
import { Award, Target, Compass, Clock } from 'lucide-react';

interface FlowchartItem {
  number: string;
  title: string;
  desc: string;
  color: string;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
}

interface WhyChooseUsFlowchartProps {
  heading?: string;
  subtitle?: string;
  onActionClick?: () => void;
  actionLabel?: string;
}

const FLOWCHART_ITEMS: FlowchartItem[] = [
  {
    number: '01',
    title: 'Expertise & Experience',
    desc: 'Licensed VRB and ISK registered valuers with a proven track record delivering court-defensible and bank-approved valuations nationwide.',
    color: '#01465A',
    Icon: Award
  },
  {
    number: '02',
    title: 'Client-Centric Approach',
    desc: 'Your deadline is our priority. We assign a dedicated lead consultant and offer express 48-hour turnarounds tailored to your brief.',
    color: '#0A6C82',
    Icon: Target
  },
  {
    number: '03',
    title: 'Innovative Solutions',
    desc: 'We combine GIS spatial mapping, RTK drone surveying, and International Valuation Standards (IVS) to produce pinpoint asset precision.',
    color: '#D96B27',
    Icon: Compass
  },
  {
    number: '04',
    title: 'Transparent Statutory Pricing',
    desc: 'We follow clear Valuers Act Cap 532 fee scales with zero hidden charges, ensuring independent reporting and measurable value.',
    color: '#C68B0A',
    Icon: Clock
  }
];

export const WhyChooseUsFlowchart: React.FC<WhyChooseUsFlowchartProps> = ({
  heading = 'Why Choose Us?',
  subtitle = 'Four pillars that define how we deliver independent, legally defensible property and asset advisory across Kenya.',
  onActionClick,
  actionLabel
}) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-1.5">
          <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-[#01465A]">
            {heading}
          </h2>
          {subtitle && (
            <p className="text-slate-600 text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {onActionClick && actionLabel && (
          <button
            onClick={onActionClick}
            className="px-4 py-2 bg-[#01465A] hover:bg-[#013646] text-white font-medium text-xs rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            {actionLabel}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {FLOWCHART_ITEMS.map((item) => {
          const IconComponent = item.Icon;
          return (
            <div
              key={item.number}
              className="relative rounded-2xl p-1 pr-3.5 pb-1.5 shadow-md flex flex-col"
              style={{ backgroundColor: item.color }}
            >
              {/* Inner White Card */}
              <div className="relative bg-white rounded-xl p-5 flex-1 flex flex-col overflow-hidden shadow-xs">
                {/* Curved Top-Right Colored Tab */}
                <svg
                  viewBox="0 0 112 72"
                  className="absolute -top-0.5 -right-0.5 w-24 h-16 pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M 0 0 L 112 0 L 112 72 C 76 72 72 38 44 26 C 24 18 14 0 0 0 Z"
                    fill={item.color}
                  />
                </svg>

                {/* Outlined Step Number inside Top-Right Tab */}
                <span
                  className="absolute top-2 right-3 text-3xl font-extrabold tracking-tight leading-none select-none pointer-events-none tabular-nums"
                  style={{
                    WebkitTextStroke: '1.5px #FFFFFF',
                    color: 'transparent'
                  }}
                >
                  {item.number}
                </span>

                {/* Top-Left Icon */}
                <div className="h-11 flex items-start">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border"
                    style={{ borderColor: `${item.color}40`, color: item.color }}
                  >
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                {/* Title & Description */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-lg font-heading font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
