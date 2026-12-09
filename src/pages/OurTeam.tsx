import React from 'react';
import { Mail } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface OurTeamProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const OurTeam: React.FC<OurTeamProps> = ({ onOpenValuationModal }) => {
  return (
    <div className="bg-white animate-fade-in">
      <SEOHead
        title="Our Team | Registered Valuers & Land Economists Kenya"
        description="Meet the leadership, VRB registered valuers, NEMA lead experts, and land economists at Amor Valuers Limited."
      />

      {/* Header Banner */}
      <section className="bg-[#054457] text-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-3">
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-tight">
            Our Multidisciplinary Team
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl leading-relaxed">
            Registered Valuers, Land Economists, NEMA Environmental Experts, Financial Consultants, and Strategic Communications Specialists.
          </p>
        </div>
      </section>

      {/* Team Grid — WHITE */}
      <section className="bg-white py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="pt-2 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                {/* Member Header */}
                <div className="space-y-1">
                  <div className="text-sm font-medium text-[#C68B0A]">
                    {member.vrbLicense ? member.vrbLicense : `${member.experienceYears}+ Years Experience`}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-heading font-normal text-[#054457]">
                    {member.name}
                  </h2>
                  <p className="text-sm font-medium text-slate-700">
                    {member.title}
                  </p>
                  <p className="text-sm text-slate-500">
                    {member.qualification}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {member.bio}
                </p>

                {/* Education */}
                {member.education && member.education.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-sm font-semibold text-[#054457] block">
                      Education & Credentials
                    </span>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                      {member.education.map((edu, idx) => (
                        <li key={idx}>{edu}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Memberships */}
                {member.memberships && member.memberships.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-sm font-semibold text-[#054457] block">
                      Professional Memberships
                    </span>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                      {member.memberships.map((mem, idx) => (
                        <li key={idx}>{mem}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Assignments */}
                {member.assignmentsHandled && member.assignmentsHandled.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-sm font-semibold text-[#054457] block">
                      Key Assignments Handled
                    </span>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc pl-4">
                      {member.assignmentsHandled.map((asgn, idx) => (
                        <li key={idx}>{asgn}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-1 text-xs sm:text-sm text-slate-600">
                  <span className="font-semibold text-[#054457]">Specializations: </span>
                  {member.expertise.join(' · ')}
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-3 flex items-center justify-between">
                <a
                  href={`mailto:${member.email}`}
                  className="text-sm font-medium text-[#054457] hover:text-[#C68B0A] hover:underline inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Specialist</span>
                </a>
                <button
                  onClick={onOpenValuationModal}
                  className="px-3.5 py-1.5 bg-[#054457] hover:bg-[#043645] text-white text-xs font-medium rounded-md transition-colors whitespace-nowrap"
                >
                  Consult
                </button>
              </div>
            </div>
          ))}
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
