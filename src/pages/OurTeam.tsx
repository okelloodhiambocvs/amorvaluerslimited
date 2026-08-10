import React from 'react';
import { 
  Users, Award, Mail, ShieldCheck, CheckCircle2, Phone, Calculator,
  Building2, Leaf, Cpu, Compass, UserCheck, Scale
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/companyData';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';

interface OurTeamProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const OurTeam: React.FC<OurTeamProps> = ({ onNavigate, onOpenValuationModal }) => {
  // Helper to map specialization to a clean icon
  const getTeamIcon = (id: string) => {
    switch (id) {
      case 'team-1':
        return <Award className="w-7 h-7 text-[#0B5C66]" />;
      case 'team-2':
        return <Leaf className="w-7 h-7 text-[#0B5C66]" />;
      case 'team-3':
        return <Cpu className="w-7 h-7 text-[#0B5C66]" />;
      case 'team-4':
        return <Building2 className="w-7 h-7 text-[#0B5C66]" />;
      case 'team-5':
        return <Compass className="w-7 h-7 text-[#0B5C66]" />;
      default:
        return <UserCheck className="w-7 h-7 text-[#0B5C66]" />;
    }
  };

  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="Our Team | Registered Valuers & Land Economists Kenya"
        description="Meet the leadership, VRB registered valuers, NEMA lead experts, and land economists at Amor Valuers Limited."
      />

      {/* Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Professional Leadership</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            Our Multidisciplinary Team
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed font-sans">
            Registered Valuers, Land Economists, NEMA Environmental Experts, Plant & Machinery Engineers, and Property Consultants.
          </p>
        </div>
      </section>

      {/* Team Cards Grid with Small Circular Icons */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200/80 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-all relative group"
            >
              <div className="space-y-4">
                {/* Header: Small Circular Icon & Badge */}
                <div className="flex items-start justify-between gap-4 pt-1">
                  <div className="w-14 h-14 rounded-full bg-[#0B5C66]/10 border-2 border-[#C9A227]/60 flex items-center justify-center shadow-md shrink-0 group-hover:bg-[#0B5C66] group-hover:text-white transition-colors duration-300">
                    <div className="group-hover:text-white transition-colors">
                      {getTeamIcon(member.id)}
                    </div>
                  </div>

                  {member.vrbLicense ? (
                    <span className="px-3 py-1 bg-[#083238] text-[#C9A227] font-mono text-[11px] font-medium rounded-full border border-[#C9A227]/40 shadow-sm shrink-0">
                      {member.vrbLicense}
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-[#0B5C66]/10 text-[#0B5C66] font-mono text-[11px] font-medium rounded-full border border-[#0B5C66]/20 shrink-0">
                      {member.experienceYears}+ Yrs Exp
                    </span>
                  )}
                </div>

                {/* Member Details */}
                <div>
                  <span className="text-[11px] font-mono font-medium text-[#0B5C66] uppercase tracking-wider block">
                    {member.title}
                  </span>
                  <h3 className="text-xl font-heading font-normal text-[#083238]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-mono font-medium text-slate-500 mt-1">
                    {member.qualification}
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {member.bio}
                </p>

                {/* Education & Qualifications */}
                {member.education && member.education.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-mono font-medium text-[#0B5C66] uppercase tracking-wider block">
                      Education & Credentials:
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-600 font-sans">
                      {member.education.map((edu, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#C9A227] font-bold">•</span>
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Memberships */}
                {member.memberships && member.memberships.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    <span className="text-[10px] font-mono font-medium text-[#0B5C66] uppercase tracking-wider block">
                      Professional Memberships:
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-600 font-sans">
                      {member.memberships.map((mem, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{mem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Assignments Handled */}
                {member.assignmentsHandled && member.assignmentsHandled.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-mono font-medium text-[#0B5C66] uppercase tracking-wider block">
                      Key Assignments Handled:
                    </span>
                    <ul className="space-y-1 text-[11px] text-slate-600 font-sans">
                      {member.assignmentsHandled.map((asgn, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-[#0B5C66] font-bold">✓</span>
                          <span>{asgn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-1.5 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-mono font-medium text-slate-400 uppercase tracking-wider block">
                    Core Specializations:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {member.expertise.map((exp, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-teal-50 text-[#083238] border border-[#0B5C66]/15 text-[11px] font-mono font-medium rounded-md">
                        {exp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono">
                <a
                  href={`mailto:${member.email}`}
                  className="text-xs font-medium text-[#0B5C66] hover:text-[#083238] hover:underline flex items-center gap-1 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact Specialist</span>
                </a>
                <button
                  onClick={onOpenValuationModal}
                  className="px-3.5 py-1.5 bg-[#083238] hover:bg-[#0B5C66] text-white text-xs font-medium rounded-xl shadow-sm transition-colors"
                >
                  Consult
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Standards Banner */}
      <section className="bg-slate-100 py-12 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-4">
          <h3 className="text-xl font-heading font-normal text-[#083238]">
            Continuous Accreditation & Compliance
          </h3>
          <p className="text-xs text-slate-600 max-w-2xl mx-auto leading-relaxed font-sans">
            All reports certified by Amor Valuers Limited undergo multi-tiered peer review to maintain 100% compliance with the Valuers Act Cap 532, Institution of Surveyors of Kenya (ISK), and International Valuation Standards (IVS).
          </p>
        </div>
      </section>

    </div>
  );
};
