import React, { useState } from 'react';
import { Award, Scale, Leaf, Mail, ChevronDown, ChevronUp } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface OurTeamProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

const TEAM_CARD_THEMES = [
  { color: '#01465A', Icon: Award },
  { color: '#0A6C82', Icon: Scale },
  { color: '#C68B0A', Icon: Leaf }
];

export const OurTeam: React.FC<OurTeamProps> = ({ onOpenValuationModal }) => {
  const [expandedId, setExpandedId] = useState<string | null>(TEAM_MEMBERS[0]?.id || null);

  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Our Team | Registered Valuers & Land Economists Kenya"
        description="Meet the leadership, VRB registered valuers, NEMA lead experts, and land economists at Amor Valuers Limited."
      />

      {/* Header Banner */}
      <section className="bg-[#01465A] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            Our Multidisciplinary Team
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Registered Valuers, Land Economists, NEMA Environmental Experts, Financial Consultants, and Strategic Communications Specialists.
          </p>
        </div>
      </section>

      {/* Team Grid — Stepped Color-Framed Dossier Cards */}
      <section className="bg-slate-50/70 py-10 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TEAM_MEMBERS.map((member, idx) => {
            const theme = TEAM_CARD_THEMES[idx % TEAM_CARD_THEMES.length];
            const HeaderIcon = theme.Icon;
            const numberLabel = String(idx + 1).padStart(2, '0');
            const isExpanded = expandedId === member.id;

            return (
              <div
                key={member.id}
                className="relative rounded-2xl p-1 pl-3 pb-2 shadow-md flex flex-col"
                style={{ backgroundColor: theme.color }}
              >
                <div className="bg-white rounded-xl overflow-hidden flex-1 flex flex-col justify-between shadow-xs">
                  <div>
                    {/* Sweeping Curved Colored Top Banner */}
                    <div
                      className="relative px-6 pt-6 pb-8 text-white overflow-hidden"
                      style={{ backgroundColor: theme.color }}
                    >
                      {/* Outlined Specialist Number */}
                      <span
                        className="absolute top-3 right-5 text-4xl font-extrabold tracking-tight leading-none select-none pointer-events-none tabular-nums opacity-90"
                        style={{
                          WebkitTextStroke: '1.5px rgba(255,255,255,0.85)',
                          color: 'transparent'
                        }}
                      >
                        {numberLabel}
                      </span>

                      <div className="relative z-10 space-y-2.5 pr-12">
                        <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
                          <HeaderIcon className="w-4 h-4 text-[#F6C453]" />
                        </div>

                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wider text-[#F6C453]">
                            {member.vrbLicense ? member.vrbLicense : `${member.experienceYears}+ Years Experience`}
                          </div>
                          <h2 className="text-xl sm:text-2xl font-heading font-normal text-white mt-0.5 leading-snug">
                            {member.name}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-100 mt-1">
                            {member.title}
                          </p>
                        </div>
                      </div>

                      {/* Subtle Curved White Cutout Bottom Edge */}
                      <svg
                        viewBox="0 0 400 24"
                        preserveAspectRatio="none"
                        className="absolute bottom-0 left-0 w-full h-4 text-white"
                        aria-hidden="true"
                      >
                        <path
                          d="M0,24 C120,0 280,0 400,24 L400,24 L0,24 Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>

                    {/* Inner Card Content */}
                    <div className="px-6 pt-3 pb-5 space-y-4">
                      <p className="text-xs font-semibold text-[#01465A] leading-relaxed">
                        {member.qualification}
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {member.bio}
                      </p>

                      <div className="text-xs sm:text-sm text-slate-600">
                        <span className="font-semibold text-[#01465A]">Specializations: </span>
                        {member.expertise.join(' · ')}
                      </div>

                      {/* Expandable Credentials & Assignments */}
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : member.id)}
                          aria-expanded={isExpanded}
                          className="text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                          style={{ color: theme.color }}
                        >
                          <span>{isExpanded ? 'Hide Credentials & Assignments' : 'View Credentials & Assignments'}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>

                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-slate-100 space-y-3">
                            {member.education && member.education.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#01465A] block">
                                  Education & Credentials
                                </span>
                                <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                                  {member.education.map((edu, i) => (
                                    <li key={i}>{edu}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {member.memberships && member.memberships.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#01465A] block">
                                  Professional Memberships
                                </span>
                                <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                                  {member.memberships.map((mem, i) => (
                                    <li key={i}>{mem}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {member.assignmentsHandled && member.assignmentsHandled.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-xs font-semibold uppercase tracking-wide text-[#01465A] block">
                                  Key Assignments Handled
                                </span>
                                <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                                  {member.assignmentsHandled.map((asgn, i) => (
                                    <li key={i}>{asgn}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-xs sm:text-sm font-medium text-[#01465A] hover:text-[#C68B0A] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Contact Specialist</span>
                    </a>
                    <button
                      onClick={onOpenValuationModal}
                      className="px-3.5 py-1.5 text-white text-xs font-medium rounded-md transition-opacity hover:opacity-90 whitespace-nowrap"
                      style={{ backgroundColor: theme.color }}
                    >
                      Consult
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Professional Standards Banner — LOGO DEEP TEAL/GREEN */}
      <section className="py-8 lg:py-10 bg-[#01465A] text-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-2.5">
          <h3 className="text-2xl font-heading font-normal text-white">
            Continuous Accreditation & Compliance
          </h3>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            All reports certified by Amor Valuers Limited undergo multi-tiered peer review to maintain compliance with the Valuers Act Cap 532, Institution of Surveyors of Kenya (ISK), and International Valuation Standards (IVS).
          </p>
        </div>
      </section>
    </div>
  );
};
