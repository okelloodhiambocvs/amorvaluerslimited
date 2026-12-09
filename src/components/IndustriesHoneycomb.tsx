import React, { useState, useEffect } from 'react';
import {
  Landmark, Building, MapPin, Shield, Scale, HardHat,
  Globe, Activity, Compass, ArrowRight, X
} from 'lucide-react';
import { INDUSTRIES } from '../data/companyData';
import { PageRoute, IndustryItem } from '../types';

interface IndustriesHoneycombProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  heading?: string;
  subtitle?: string;
  initialSelectedId?: string;
  showAllProfilesLink?: boolean;
}

interface HexSlot {
  id: string;
  label: string;
  col: number;
  row: number;
  color: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  industry?: IndustryItem;
}

const getIndustryMeta = (id: string) => {
  switch (id) {
    case 'banks':
      return { label: 'BANKS & LENDERS', Icon: Landmark, col: 0, row: 1, color: '#0A6C82' };
    case 'government':
      return { label: 'GOVERNMENT', Icon: Building, col: 1, row: 0.5, color: '#C68B0A' };
    case 'insurance':
      return { label: 'INSURANCE', Icon: Shield, col: 1, row: 1.5, color: '#01465A' };
    case 'county-governments':
      return { label: 'COUNTY GOVTS', Icon: MapPin, col: 2, row: 0, color: '#01465A' };
    case 'law-firms':
      return { label: 'LAW FIRMS', Icon: Scale, col: 2, row: 2, color: '#C68B0A' };
    case 'developers':
      return { label: 'DEVELOPERS', Icon: HardHat, col: 3, row: 0.5, color: '#C68B0A' };
    case 'ngos':
      return { label: 'NGOS & DONORS', Icon: Globe, col: 3, row: 1.5, color: '#01465A' };
    case 'hospitals':
      return { label: 'HEALTHCARE', Icon: Activity, col: 4, row: 1, color: '#0A6C82' };
    default:
      return { label: id.toUpperCase(), Icon: Compass, col: 2, row: 1, color: '#0A6C82' };
  }
};

export const IndustriesHoneycomb: React.FC<IndustriesHoneycombProps> = ({
  onNavigate,
  onOpenValuationModal,
  heading = 'INDUSTRIES WE SERVE',
  subtitle = 'Select any sector hexagon below to view deliverables and institutional experience.',
  initialSelectedId,
  showAllProfilesLink = true
}) => {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string | null>(initialSelectedId || null);

  useEffect(() => {
    setSelectedIndustryId(initialSelectedId || null);
  }, [initialSelectedId]);

  const slots: HexSlot[] = [
    ...INDUSTRIES.map((ind) => {
      const meta = getIndustryMeta(ind.id);
      return {
        id: ind.id,
        label: meta.label,
        col: meta.col,
        row: meta.row,
        color: meta.color,
        Icon: meta.Icon,
        industry: ind
      };
    }),
    {
      id: 'all-sectors',
      label: '47 COUNTIES',
      col: 2,
      row: 1,
      color: '#0A6C82',
      Icon: Compass
    }
  ];

  const selectedIndustry = selectedIndustryId
    ? INDUSTRIES.find((i) => i.id === selectedIndustryId) || null
    : null;

  // Flat-top hex geometry for desktop (1-2-3-2-1 honeycomb matching reference cluster)
  const hexWidth = 158;
  const hexHeight = 136;
  const gap = 8;
  const colStep = hexWidth * 0.75 + gap;
  const rowStep = hexHeight + gap;
  const totalWidth = hexWidth + 4 * colStep;
  const totalHeight = hexHeight + 2 * rowStep;

  const handleHexClick = (slot: HexSlot) => {
    if (!slot.industry) {
      onNavigate('industries');
      return;
    }
    setSelectedIndustryId((prev) => (prev === slot.id ? null : slot.id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-[#01465A]">
            {heading}
          </h2>
          {subtitle && (
            <p className="text-slate-600 text-sm sm:text-base">
              {subtitle}
            </p>
          )}
        </div>
        {showAllProfilesLink && (
          <button
            onClick={() => onNavigate('industries')}
            className="text-sm font-medium text-[#01465A] hover:text-[#C68B0A] hover:underline inline-flex items-center gap-1 whitespace-nowrap self-start sm:self-auto"
          >
            <span>View Full Industry Profiles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Desktop 1-2-3-2-1 Honeycomb Cluster */}
      <div className="hidden md:flex justify-center py-2">
        <div
          className="relative select-none"
          style={{ width: `${totalWidth}px`, height: `${totalHeight}px` }}
        >
          {slots.map((slot) => {
            const IconComponent = slot.Icon;
            const isSelected = selectedIndustryId === slot.id;
            const left = slot.col * colStep;
            const top = slot.row * rowStep;

            return (
              <button
                key={slot.id}
                type="button"
                aria-expanded={slot.industry ? isSelected : undefined}
                onClick={() => handleHexClick(slot)}
                style={{
                  left: `${left}px`,
                  top: `${top}px`,
                  width: `${hexWidth}px`,
                  height: `${hexHeight}px`,
                  backgroundColor: slot.color,
                  clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                }}
                className={`absolute flex flex-col items-center justify-center gap-2 px-4 text-white transition-all duration-200 focus:outline-none cursor-pointer ${
                  isSelected
                    ? 'scale-105 brightness-110 z-20'
                    : 'hover:scale-105 hover:brightness-110 hover:z-10'
                }`}
              >
                <IconComponent className="w-8 h-8 text-white shrink-0" strokeWidth={1.65} />
                <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-center leading-tight text-white">
                  {slot.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Hexagonal Grid */}
      <div className="md:hidden grid grid-cols-2 gap-3 justify-items-center">
        {slots
          .filter((slot) => Boolean(slot.industry))
          .map((slot) => {
            const IconComponent = slot.Icon;
            const isSelected = selectedIndustryId === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                aria-expanded={isSelected}
                onClick={() => handleHexClick(slot)}
                style={{
                  backgroundColor: slot.color,
                  clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'
                }}
                className={`w-[152px] h-[132px] flex flex-col items-center justify-center gap-1.5 px-3 text-white transition-transform ${
                  isSelected ? 'scale-105 brightness-110' : 'hover:scale-105'
                }`}
              >
                <IconComponent className="w-7 h-7 text-white shrink-0" strokeWidth={1.65} />
                <span className="text-[11px] font-heading font-bold uppercase tracking-wide text-center leading-tight text-white">
                  {slot.label}
                </span>
              </button>
            );
          })}
      </div>

      {/* Expandable Selected Industry Panel (closed by default until clicked) */}
      {selectedIndustry && (
        <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-xs space-y-4 animate-fade-in">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-[#01465A]">
              {selectedIndustry.name}
            </h3>
            <button
              type="button"
              onClick={() => setSelectedIndustryId(null)}
              aria-label="Close sector details"
              className="p-1.5 text-slate-400 hover:text-[#01465A] rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {selectedIndustry.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
            <div>
              <span className="font-semibold text-[#01465A]">Key Valuation Services: </span>
              {selectedIndustry.keyServices.join(' · ')}
            </div>
            <div>
              <span className="font-semibold text-[#01465A]">Track Record: </span>
              {selectedIndustry.caseHighlight}
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <button
              onClick={() =>
                showAllProfilesLink
                  ? onNavigate('industries', selectedIndustry.id)
                  : onNavigate('services')
              }
              className="text-xs sm:text-sm font-medium text-[#01465A] hover:text-[#C68B0A] inline-flex items-center gap-1 transition-colors"
            >
              <span>{showAllProfilesLink ? 'Full Sector Profile' : 'Explore Associated Services'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenValuationModal}
              className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md transition-colors"
            >
              Request Consultation
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
