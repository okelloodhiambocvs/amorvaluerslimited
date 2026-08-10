import React from 'react';
import { 
  Award, ShieldCheck, Cpu, MapPin, CheckCircle2, 
  Shield, Clock, FileCheck, ArrowRight, Layers, Lock, Zap,
  BarChart3, Compass, Users2, Briefcase, Eye, Sparkles
} from 'lucide-react';
import { PageRoute } from '../types';
import { SEOHead } from '../components/SEOHead';
import { TrustIndicators } from '../components/TrustIndicators';

interface WhyChooseUsProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onNavigate, onOpenValuationModal }) => {
  const pillars = [
    {
      title: '1. Registered & Licensed Professionals',
      desc: 'Our entire technical valuation team consists of fully registered and licensed Land Economists and Valuers holding active practicing certificates issued by the Valuers Registration Board (VRB) under the Valuers Act Cap 532 of the Laws of Kenya. In addition, our principal partners maintain corporate memberships with the Institution of Surveyors of Kenya (ISK - Valuation and Estate Management Surveyors Chapter) and NEMA as Lead Environmental Experts. This regulatory compliance guarantees that every valuation report, asset register, and environmental assessment issued by Amor Valuers Limited carries full legal validity in Kenyan courts, statutory revenue authorities, financial credit committees, and international auditing organizations.',
      icon: Award,
      bullets: ['Full compliance with Valuers Act Cap 532', 'NEMA Certified Lead Environmental Experts', 'Full corporate membership with ISK (VEMS Chapter)']
    },
    {
      title: '2. Uncompromised Independent Reports',
      desc: 'We maintain absolute zero-conflict independence across all valuation and advisory assignments. Whether conducting open market appraisals for buyers, mortgage valuations for commercial banks, compulsory acquisition audits for government bodies, or financial reporting appraisals for corporate boards, our findings remain strictly objective, transparent, and uninfluenced by external transaction incentives. Our rigorous peer-review process ensures that property values reflect empirical market evidence, verified lease yields, and true physical asset conditions, providing bank credit officers and institutional investors with bulletproof security appraisals.',
      icon: ShieldCheck,
      bullets: ['Strict zero-bias independence policy', 'Adherence to ISK Code of Ethics', 'Court and credit-committee defensible reports']
    },
    {
      title: '3. Data-Driven Market Analytics',
      desc: 'Our valuation opinions are grounded in real-time, empirically gathered transaction data and macroeconomic land metrics across Kenya. We maintain a proprietary spatial real estate database tracking land sale trends, commercial rental yields, industrial cap rates, and construction cost indices across all 47 counties. By combining quantitative econometric modeling with qualitative field verification, we eliminate speculative pricing errors, enabling our clients to navigate volatile market cycles with confidence and make data-backed asset management decisions.',
      icon: BarChart3,
      bullets: ['Proprietary 47-county real estate transaction database', 'Econometric DCF yield and cap rate modeling', 'Verified lease and yield benchmarks']
    },
    {
      title: '4. Advanced GIS & Drone Spatial Mapping',
      desc: 'Amor Valuers Limited integrates cutting-edge Geographic Information Systems (GIS), high-density RTK drone aerial photogrammetry, and spatial boundary verification into land and infrastructure valuations. This spatial capability allows us to perform sub-meter beacon overlays, detect wayleave encroachments, analyze topographical slope constraints, and verify official Registry Index Maps (RIM) against ground realities. For large-scale agricultural schemes, highway corridors, and utility wayleaves, our GIS mapping provides spatial clarity that traditional manual surveys cannot match.',
      icon: Cpu,
      bullets: ['Sub-meter RTK drone aerial photogrammetry', 'Automated GIS boundary and beacon overlays', 'Digital spatial wayleave encroachment detection']
    },
    {
      title: '5. Modern International Valuation Methodologies',
      desc: 'Our valuation frameworks align strictly with International Valuation Standards (IVS), RICS Red Book best practices, and International Financial Reporting Standards (IFRS 16 / IAS 16). We apply appropriate valuation methodologies—including Direct Market Comparison, Income Capitalization, Discounted Cash Flow (DCF), Depreciated Replacement Cost (DRC), and Residual Land Analysis—tailored to the specific asset class and instruction purpose. This international methodology alignment ensures that our reports are seamlessly accepted by multinational auditing firms, international development lenders, and global private equity funds.',
      icon: Layers,
      bullets: ['Strict adherence to IVS and RICS Red Book', 'IFRS 16 and IAS 16 balance sheet compliance', 'Multi-scenario DCF and residual development modeling']
    },
    {
      title: '6. Double-Tier Quality Assurance Framework',
      desc: 'Quality control is embedded into every stage of our workflow. Before any valuation report is sealed and dispatched, it undergoes a dual-tier peer review process: first by a Senior Quality Auditor who cross-checks registry searches, beacon coordinates, and comparative evidence, and second by a Principal Registered Valuer who validates the final valuation opinion and signs off under seal. This double-tier audit guarantees zero-defect report accuracy, protecting our clients against compliance risks and legal disputes.',
      icon: FileCheck,
      bullets: ['Dual-layer peer review and cross-verification', 'Registry search and beacon audit validation', '100% defect-free report guarantee']
    },
    {
      title: '7. Strategic National Presence Across Kenya',
      desc: 'With fully equipped regional branch offices in Nairobi, Kisumu, Eldoret, and Mombasa, Amor Valuers Limited delivers rapid, cost-effective coverage across all 47 counties in Kenya. Our local presence in key economic hubs ensures deep familiarity with regional land registries, county planning regulations, local market dynamics, and cultural stakeholder nuances. We deploy field teams quickly without incurring prohibitive mobilization costs or long distance travel delays.',
      icon: MapPin,
      bullets: ['Physical offices in Nairobi, Kisumu, Eldoret & Mombasa', 'In-depth local county land registry familiarity', 'Zero mobilization delays for remote county assignments']
    },
    {
      title: '8. Fast-Track Express Turnarounds',
      desc: 'We recognize that financial transactions, credit facility approvals, and legal settlements operate under strict time limits. Amor Valuers Limited operates dedicated express field teams capable of delivering comprehensive valuation reports within 48 to 72 hours for standard residential and commercial instructions. Through our digital report transmission portal, credit officers and legal counsels receive real-time inspection status updates and instant PDF dispatches upon sign-off.',
      icon: Clock,
      bullets: ['Express 48 to 72 hour turnaround options', 'Direct secure PDF transmission to lenders', 'Real-time field inspection status tracking']
    },
    {
      title: '9. Bank-Level Confidentiality & Data Security',
      desc: 'We treat client information, institutional balance sheets, and high-net-worth property portfolios with utmost confidentiality. All project files, spatial drone maps, and financial models are encrypted and stored in secure cloud environments with role-based access restrictions. We execute Non-Disclosure Agreements (NDAs) for all sensitive corporate and government briefs, ensuring full peace of mind for institutional stakeholders.',
      icon: Lock,
      bullets: ['Executing NDAs on all institutional assignments', 'Bank-grade encrypted cloud report storage', 'Role-based access controls and privacy protocols']
    },
    {
      title: '10. Unwavering Professional Ethics',
      desc: 'Professional integrity is the cornerstone of our corporate philosophy. Amor Valuers Limited adheres rigorously to the ISK Code of Professional Conduct, the Valuers Act Cap 532 guidelines, and anti-bribery standards. We maintain zero tolerance for unethical practices, misrepresentation, or inflated valuations, giving financial institutions, courts of law, and statutory revenue bodies complete confidence in our certified documentation.',
      icon: Shield,
      bullets: ['Zero tolerance for unethical or inflated reporting', 'Strict adherence to ISK Code of Professional Conduct', 'Full transparency in fee structures and methodology']
    },
    {
      title: '11. Deep Corporate & Institutional Experience',
      desc: 'Over the years, our leadership and senior consultants have successfully managed complex, high-stakes valuation and consultancy assignments for major commercial banks, state corporations, infrastructure agencies, county governments, and international non-governmental organizations across East Africa. This extensive track record equips us with the technical depth required to tackle intricate multi-asset portfolios, plant and machinery revaluations, and compulsory acquisition projects.',
      icon: Briefcase,
      bullets: ['Extensive portfolio of public and private sector assignments', 'Specialization in plant, machinery & complex land portfolios', 'Empanelled with leading commercial banks and SACCOs']
    },
    {
      title: '12. Personalized Client-Centric Approach',
      desc: 'We believe that exceptional professional service requires clear communication, active responsiveness, and tailored advisory. Every client instruction at Amor Valuers Limited is assigned a dedicated Lead Consultant who serves as a single point of contact from initial site inspection to final report submission. We take time to understand our clients’ specific strategic goals, providing actionable valuation insights that extend beyond numbers to support long-term wealth creation and risk mitigation.',
      icon: Users2,
      bullets: ['Dedicated Lead Consultant for every project brief', 'Customized valuation and advisory documentation', 'Post-valuation consultation and credit-committee support']
    }
  ];

  return (
    <div className="space-y-16 lg:space-y-24 pb-16 animate-fade-in">
      <SEOHead 
        title="Why Choose Us | The Amor Valuers Standard"
        description="Discover why leading financial institutions, government ministries, and corporate funds choose Amor Valuers Limited for property valuation and asset advisory."
      />

      {/* Header Banner */}
      <section className="bg-[#083238] text-white py-16 lg:py-20 relative overflow-hidden border-b-2 border-[#C9A227]">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 relative z-10 space-y-4">
          <div className="inline-flex items-center space-x-2 text-[#C9A227] text-xs font-mono font-medium uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Institutional Grade Standards</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal tracking-wide">
            Why Choose Amor Valuers Limited
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed font-sans">
            Combining technical excellence, spatial precision, international standard methodologies, and uncompromising integrity to protect and optimize your high-value real estate assets.
          </p>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200/80 space-y-5 flex flex-col justify-between hover:-translate-y-1 transition-all group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#0B5C66] text-white flex items-center justify-center shadow-lg border border-[#C9A227]/30 group-hover:scale-105 transition-transform">
                    <Icon className="w-7 h-7 text-[#C9A227]" />
                  </div>

                  <h3 className="text-xl font-heading font-normal text-[#083238]">
                    {p.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-justify font-sans">
                    {p.desc}
                  </p>

                  <div className="pt-3 space-y-1.5 text-xs font-mono font-medium text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {p.bullets.map((b, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C9A227] shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end font-mono">
                  <button
                    onClick={onOpenValuationModal}
                    className="text-xs font-medium text-[#0B5C66] hover:text-[#083238] flex items-center gap-1.5 transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust Indicators Integration */}
      <TrustIndicators />

      {/* CTA Bar */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-[#083238] text-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C9A227]/30">
          <div className="space-y-2">
            <h3 className="text-2xl font-heading font-normal text-white">
              Experience the Amor Standard Today
            </h3>
            <p className="text-xs text-slate-300 max-w-xl font-sans">
              Submit your property valuation instructions or request a formal technical proposal from our senior land economists.
            </p>
          </div>
          <button
            onClick={onOpenValuationModal}
            className="px-8 py-4 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-900 font-mono font-medium text-xs uppercase tracking-wider rounded-xl shadow-lg shrink-0 transition-transform active:scale-95"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
};
