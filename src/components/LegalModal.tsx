import React, { useState } from 'react';
import { 
  X, ShieldCheck, FileText, Search, Printer, Download, CheckCircle2, 
  Scale, Lock, FileCheck, Landmark, Building2, Gavel, HelpCircle 
} from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'privacy' | 'terms';
}

export const LegalModal: React.FC<LegalModalProps> = ({ 
  isOpen, 
  onClose, 
  defaultTab = 'privacy' 
}) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(defaultTab);
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  // Sync tab if prop changes when opened
  React.useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab, isOpen]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-[#083238] text-white w-full max-w-5xl max-h-[92vh] rounded-2xl shadow-2xl border border-[#C9A227]/40 flex flex-col overflow-hidden my-auto">
        
        {/* Header Bar */}
        <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/40">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Scale className="w-5 h-5 text-[#C9A227]" />
              <span className="text-xs font-mono font-bold text-[#C9A227] uppercase tracking-wider">
                Amor Valuers Limited Legal Framework
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-heading font-normal text-white">
              {activeTab === 'privacy' ? 'Data Privacy & Protection Policy' : 'Terms & Conditions of Engagement'}
            </h2>
            <p className="text-xs text-slate-300 font-sans">
              Statutory Compliance under the Laws of Kenya, Constitution of Kenya 2010, & International Valuation Standards (IVS 2024).
            </p>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto">
            <button
              onClick={handlePrint}
              title="Print Document"
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/10"
            >
              <Printer className="w-4 h-4 text-[#C9A227]" />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/10 hover:bg-red-500/20 hover:text-red-300 text-slate-300 rounded-lg transition-colors border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Selection & Search Navigation Bar */}
        <div className="px-5 py-3 bg-slate-900/70 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center space-x-2 bg-slate-950/60 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'privacy' 
                  ? 'bg-[#C9A227] text-slate-950 shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Privacy Policy (Kenya DPA 2019)</span>
            </button>

            <button
              onClick={() => setActiveTab('terms')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'terms' 
                  ? 'bg-[#C9A227] text-slate-950 shadow-md' 
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Terms & Conditions (IVS / Cap 532)</span>
            </button>
          </div>

          {/* Quick Search inside legal text */}
          <div className="relative flex-1 md:max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter clause or keyword..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900/90 border border-white/10 rounded-lg text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#C9A227]"
            />
          </div>
        </div>

        {/* Legal Text Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1 text-xs text-slate-200 leading-relaxed font-sans select-text">
          
          {/* PRIVACY POLICY TAB */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              
              {/* Highlight Badge Bar */}
              <div className="p-4 bg-white/5 rounded-xl border border-[#C9A227]/30 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#C9A227] font-mono">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> Kenya Data Protection Act No. 24 of 2019 Compliant
                </span>
                <span>• Effective Date: January 1, 2026</span>
                <span>• Reg. Data Controller: Amor Valuers Limited</span>
              </div>

              {/* Section 1 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">1.</span> Constitutional Foundation & Preamble
                </h3>
                <p>
                  Amor Valuers Limited ("the Firm", "We", "Us", or "Our") is registered under the Companies Act of Kenya and licensed by the Valuers Registration Board (VRB Reg. Cap 532) and the Institution of Surveyors of Kenya (ISK). This Privacy Policy is enacted pursuant to <strong>Article 31(c) and (d) of the Constitution of Kenya 2010</strong>, which guarantees every citizen the right to privacy, including the right not to have information relating to their family or private affairs unnecessarily required or revealed, and the right to have the privacy of their communications conditioned by law.
                </p>
                <p>
                  This policy governs the processing, collection, storage, transfer, and destruction of personal data obtained through our property valuation portals, physical regional branches (Nairobi, Kisumu, Eldoret, Mombasa), field survey GIS operations, and digital platforms in strict adherence to the <strong>Kenya Data Protection Act, No. 24 of 2019</strong> and international standards including the EU General Data Protection Regulation (GDPR).
                </p>
              </section>

              {/* Section 2 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">2.</span> Data Categories Collected
                </h3>
                <p>In executing professional property valuation, asset auditing, land economy consultancy, and Environmental Impact Assessments (EIA), we collect the following categories of data:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                  <li><strong>Personal Identifiers:</strong> Full legal names, National Identity Card (ID) numbers, Passport numbers, KRA PIN numbers, and corporate registration documents.</li>
                  <li><strong>Land & Property Ownership Data:</strong> Title Deed numbers, Land Reference (L.R.) parcel numbers, Deed Plans, Mutational Schemes, Registry Index Maps (RIM), Search Certificates from the Ministry of Lands & Physical Planning (Ardhisasa portal), sale agreements, and lease documentation.</li>
                  <li><strong>Financial & Mortgage Information:</strong> Bank account details, facility loan numbers, mortgage application references, income statements (for statutory land acquisition compensation audits), and professional fee invoicing details.</li>
                  <li><strong>Spatial & Geographical Telemetry:</strong> Precise GPS coordinates, aerial drone imagery, property boundary polygons, physical site photography, and structural defect documentation.</li>
                  <li><strong>Digital & Web Metadata:</strong> IP addresses, browser user-agent strings, session cookies, and interactive form submissions.</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">3.</span> Legal Bases & Principles of Processing
                </h3>
                <p>
                  In accordance with <strong>Section 25 of the Data Protection Act 2019</strong>, personal data is processed lawfully, fairly, and in a transparent manner. Processing is strictly anchored on the following statutory grounds:
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-slate-300">
                  <li><strong>Performance of Contract:</strong> Necessary to execute property valuation instructions, issue IVS-compliant reports, conduct boundary verifications, or fulfill banking security requirements.</li>
                  <li><strong>Statutory & Regulatory Obligation:</strong> Compliance with the Valuers Act Cap 532, Land Registration Act 2012, Tax Procedures Act 2015, and Anti-Money Laundering (AML/CFT) disclosures required by the Financial Reporting Centre (FRC) Kenya.</li>
                  <li><strong>Legitimate Professional Interest:</strong> Defending legal claims, maintaining valuation archives for professional indemnity audit trails, and verifying land ownership authenticity.</li>
                  <li><strong>Explicit Consent:</strong> Granted by data subjects when requesting online quotes, subscribing to real estate newsletters, or submitting survey forms.</li>
                </ol>
              </section>

              {/* Section 4 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">4.</span> Statutory Rights of Data Subjects
                </h3>
                <p>Under <strong>Section 26 of the Kenya Data Protection Act 2019</strong>, all clients and stakeholders enjoy enforceable rights:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="font-bold text-white text-xs mb-1">Right to be Informed & Access</h4>
                    <p className="text-[11px] text-slate-300">Request confirmation and copies of all personal and property records held by the Firm without unreasonable delay.</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="font-bold text-white text-xs mb-1">Right to Rectification & Erasure</h4>
                    <p className="text-[11px] text-slate-300">Request correction of inaccurate land data or erasure of data where statutory retention obligations have expired.</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="font-bold text-white text-xs mb-1">Right to Object & Restrict</h4>
                    <p className="text-[11px] text-slate-300">Object to automated processing, direct marketing communications, or non-essential spatial data profiling.</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="font-bold text-white text-xs mb-1">Right to Data Portability</h4>
                    <p className="text-[11px] text-slate-300">Receive personal data in a structured, standard digital format for transfer to another registered valuation entity.</p>
                  </div>
                </div>
              </section>

              {/* Section 5 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">5.</span> Data Storage, Security & Cross-Border Safeguards
                </h3>
                <p>
                  Property valuation data is stored on encrypted, access-controlled cloud servers utilizing AES-256 bits encryption and ISO 27001 certified data centers. Cross-border transfers (e.g. to international funding partners or global real estate funds) are conducted in strict compliance with <strong>Sections 48 and 49 of the Data Protection Act 2019</strong>, ensuring destination jurisdictions maintain adequate data protection safeguards or standard contractual clauses.
                </p>
                <p>
                  In accordance with statutory limitations under the Kenya Companies Act 2015 and VRB practice guidelines, valuation workpapers and title search records are retained for a minimum of <strong>seven (7) years</strong> following report delivery, after which hard copies are shred in accordance with DIN 66399 standards and digital records purged securely.
                </p>
              </section>

              {/* Section 6 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">6.</span> Breach Notification & Regulatory Complaints
                </h3>
                <p>
                  In the event of a security breach compromising client personal data, Amor Valuers Limited shall notify the <strong>Office of the Data Protection Commissioner (ODPC) Kenya</strong> within <strong>72 hours</strong> of discovery in accordance with Section 43 of the DPA 2019, and communicate directly with affected data subjects.
                </p>
                <p>
                  Data subjects maintain the right to lodge a formal statutory complaint with the Office of the Data Protection Commissioner at <em>complaints@odpc.go.ke</em> or through our Data Protection Officer at <em>dpo@amorvaluers.co.ke</em>.
                </p>
              </section>

            </div>
          )}

          {/* TERMS & CONDITIONS TAB */}
          {activeTab === 'terms' && (
            <div className="space-y-6">
              
              {/* Highlight Badge Bar */}
              <div className="p-4 bg-white/5 rounded-xl border border-[#C9A227]/30 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#C9A227] font-mono">
                <span className="flex items-center gap-1.5">
                  <Landmark className="w-4 h-4" /> Valuers Act Cap 532 & IVS 2024 Framework
                </span>
                <span>• Governing Jurisdiction: Republic of Kenya</span>
                <span>• ISK & VRB Certified</span>
              </div>

              {/* Section 1 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">1.</span> Regulatory Status & Authority
                </h3>
                <p>
                  These Terms & Conditions of Engagement govern all professional valuation, estate management, land economy consultancy, asset auditing, and Environmental Impact Assessment (EIA) instructions issued to <strong>Amor Valuers Limited</strong>.
                </p>
                <p>
                  All valuation assignments are executed exclusively under the direct supervision of registered and practicing members of the <strong>Valuers Registration Board (VRB)</strong> established under the Valuers Act, Cap 532 of the Laws of Kenya, and Full Members of the <strong>Institution of Surveyors of Kenya (ISK)</strong>. Reports adhere strictly to the <strong>International Valuation Standards (IVS 2024 Edition)</strong>.
                </p>
              </section>

              {/* Section 2 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">2.</span> Constitutional Property Protection & Valuation Standards
                </h3>
                <p>
                  Valuation figures are compiled with due regard to <strong>Article 40 of the Constitution of Kenya 2010</strong> (Protection of Right to Property), the Land Act 2012, Land Registration Act 2012, Community Land Act 2016, and Section 3 of the Land Acquisition Act procedures for compulsory government acquisition and Resettlement Action Plans (RAP).
                </p>
                <p>Bases of Value defined in our reports strictly conform to IVS definitions:</p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                  <li><strong>Market Value (MV):</strong> The estimated amount for which an asset or liability should exchange on the valuation date between a willing buyer and a willing seller in an arm’s-length transaction.</li>
                  <li><strong>Forced Sale Value (FSV):</strong> The estimated amount realized from the sale of an asset under forced or distressed circumstances (typically calculated at a standard statutory discount to Market Value as mandated by credit policy).</li>
                  <li><strong>Gross Current Replacement Cost (GCRC) / Reinstatement Value:</strong> For insurance underwriting and asset tagging assessments.</li>
                </ul>
              </section>

              {/* Section 3 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">3.</span> Client Warranties & Document Authenticity
                </h3>
                <p>
                  In compliance with the <strong>Consumer Protection Act 2012 Laws of Kenya</strong>, the client warrants that all documents supplied—including Title Deeds, Certificates of Lease, Registry Index Maps (RIM), Deed Plans, approved architectural drawings, and encumbrance disclosures—are genuine, complete, and unencumbered by unrevealed legal disputes.
                </p>
                <p>
                  Amor Valuers Limited conducts independent title searches via the Ministry of Lands Ardhisasa portal and local land registries; however, the Firm accepts no liability for latent title defects or government caveats not revealed in official registry records.
                </p>
              </section>

              {/* Section 4 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">4.</span> Inspection Scope & Technical Limitations
                </h3>
                <p>
                  Unless specifically contracted for structural engineering audits, physical site inspections conducted by Amor Valuers Limited are non-invasive visual assessments. Structural components, unexposed foundations, timber rot, or underground utility easements are inspected visually without destructive testing. Environmental contamination audits require a separate NEMA Lead Expert Environmental Impact Assessment instruction.
                </p>
              </section>

              {/* Section 5 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">5.</span> Professional Fees, Scale & Payment Terms
                </h3>
                <p>
                  Professional valuation fees are assessed in accordance with the <strong>Valuers (Remuneration) Order Laws of Kenya</strong> or as mutually agreed in writing prior to assignment commencement.
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
                  <li>Fees are exclusive of statutory Value Added Tax (16% VAT) and mandatory official land search disbursements.</li>
                  <li>Valuation reports are released upon 100% settlement of professional fee invoices unless specific institutional credit arrangements exist for panelled commercial banks.</li>
                  <li>In the event of instruction cancellation after site inspection, a quantum meruit fee of 50% of agreed fees plus incurred disbursements remains payable.</li>
                </ul>
              </section>

              {/* Section 6 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">6.</span> Third-Party Reliance & Duty of Care
                </h3>
                <p>
                  Valuation reports prepared by Amor Valuers Limited are confidential and issued strictly for the specific purpose and named client/financial institution declared in the engagement letter. No third party may rely on the report for mortgage lending or investment decisions without explicit written consent from Amor Valuers Limited.
                </p>
              </section>

              {/* Section 7 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">7.</span> Dispute Resolution & Statutory Arbitration
                </h3>
                <p>
                  Any controversy, claim, or dispute arising out of or relating to professional engagement shall first be submitted to mutual executive conciliation. Failing amicable resolution within 30 days, the dispute shall be referred to final and binding arbitration under the <strong>Arbitration Act, Cap 49 of the Laws of Kenya</strong>.
                </p>
                <p>
                  The arbitrator shall be appointed jointly by the parties or, failing agreement, by the Chairman of the Institution of Surveyors of Kenya (ISK). The seat of arbitration shall be Nairobi, Kenya, and proceedings conducted in English.
                </p>
              </section>

              {/* Section 8 */}
              <section className="space-y-2">
                <h3 className="text-sm font-bold font-heading text-white flex items-center gap-2 border-b border-white/10 pb-2">
                  <span className="text-[#C9A227]">8.</span> Governing Law & Forum
                </h3>
                <p>
                  These Terms shall be governed by and construed in accordance with the <strong>Laws of the Republic of Kenya</strong>, and the parties submit to the exclusive jurisdiction of the Environment and Land Court (ELC) and High Court of Kenya.
                </p>
              </section>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-900/80 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-[#C9A227]" />
            <span>Amor Valuers Limited • Headquarters: Nairobi, Kenya</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg border border-white/10 transition-colors flex items-center space-x-1"
            >
              <FileCheck className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{copied ? 'Link Copied!' : 'Share Legal Link'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-5 py-1.5 bg-[#C9A227] hover:bg-[#b38e1e] text-slate-950 font-bold rounded-lg transition-colors"
            >
              Acknowledge & Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
