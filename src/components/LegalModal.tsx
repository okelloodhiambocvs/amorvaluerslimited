import React, { useState } from 'react';
import { X, Printer, Search } from 'lucide-react';
import { sanitizeTextInput } from '../utils/sanitize';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white text-slate-800 w-full max-w-4xl max-h-[90vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden my-auto">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#01465A] text-white border-b-2 border-[#C68B0A] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-heading font-bold uppercase tracking-wide text-white">
              {activeTab === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
            </h2>
            <p className="text-xs text-slate-200">
              Statutory Compliance under the Laws of Kenya.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrint}
              title="Print Document"
              className="p-1.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            >
              <Printer className="w-4 h-4 text-[#C68B0A]" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              aria-label="Close legal modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Selection & Search */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'privacy'
                  ? 'bg-[#01465A] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Privacy Policy
            </button>

            <button
              onClick={() => setActiveTab('terms')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeTab === 'terms'
                  ? 'bg-[#01465A] text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Terms & Conditions
            </button>
          </div>

          <div className="relative flex-1 md:max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              maxLength={100}
              value={searchTerm}
              onChange={(e) => setSearchTerm(sanitizeTextInput(e.target.value, 100))}
              placeholder="Filter clause or keyword..."
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#01465A]"
            />
          </div>
        </div>

        {/* Legal Text Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs text-slate-700 leading-relaxed select-text">
          {activeTab === 'privacy' && (
            <div className="space-y-5">
              <div className="pb-3 border-b border-slate-200 text-[11px] text-[#054457] font-medium flex flex-wrap gap-3">
                <span>Kenya Data Protection Act No. 24 of 2019 Compliant</span>
                <span>·</span>
                <span>Effective Date: January 1, 2026</span>
                <span>·</span>
                <span>Data Controller: Amor Valuers Limited</span>
              </div>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  1. Constitutional Foundation & Preamble
                </h3>
                <p>
                  Amor Valuers Limited ("the Firm", "We", "Us", or "Our") is registered under the Companies Act of Kenya and licensed by the Valuers Registration Board (VRB) and the Institution of Surveyors of Kenya (ISK). This Privacy Policy is enacted pursuant to <strong>Article 31(c) and (d) of the Constitution of Kenya 2010</strong>, governing the processing, collection, storage, transfer, and destruction of personal data in adherence to the <strong>Kenya Data Protection Act, No. 24 of 2019</strong>.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  2. Data Categories Collected
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  <li><strong>Personal Identifiers:</strong> Full legal names, National ID / Passport numbers, KRA PIN numbers, and corporate registration documents.</li>
                  <li><strong>Land & Property Ownership Data:</strong> Title Deed numbers, Land Reference (L.R.) numbers, Deed Plans, Registry Index Maps (RIM), and Official Search Certificates.</li>
                  <li><strong>Financial & Mortgage Information:</strong> Bank facility loan references and fee invoicing details.</li>
                  <li><strong>Spatial & Geographical Data:</strong> GPS coordinates, aerial survey imagery, and physical site inspection records.</li>
                </ul>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  3. Legal Bases & Principles of Processing
                </h3>
                <p>
                  In accordance with Section 25 of the Data Protection Act 2019, data is processed lawfully for performance of valuation contracts, statutory compliance (Valuers Act Cap 532, Land Registration Act 2012, Tax Procedures Act 2015), legitimate professional archival obligations, and explicit client consent.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  4. Statutory Rights of Data Subjects
                </h3>
                <p>
                  Under Section 26 of the Kenya Data Protection Act 2019, clients enjoy rights to be informed, access personal and property records, request rectification or erasure, object to non-essential profiling, and request data portability.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  5. Data Storage, Security & Retention
                </h3>
                <p>
                  Valuation data is stored on encrypted, access-controlled servers and retained for a statutory minimum of seven (7) years following report delivery in line with Kenya Companies Act and VRB practice guidelines.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  6. Breach Notification & Regulatory Complaints
                </h3>
                <p>
                  In the event of a data breach, Amor Valuers Limited notifies the Office of the Data Protection Commissioner (ODPC) Kenya within 72 hours. Inquiries may be directed to <em>amorvaluersltd@gmail.com</em>.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-5">
              <div className="pb-3 border-b border-slate-200 text-[11px] text-[#054457] font-medium flex flex-wrap gap-3">
                <span>Valuers Act Cap 532 & IVS 2024 Framework</span>
                <span>·</span>
                <span>Governing Jurisdiction: Republic of Kenya</span>
              </div>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  1. Regulatory Status & Authority
                </h3>
                <p>
                  All valuation assignments are executed under the supervision of registered and practicing members of the Valuers Registration Board (VRB) under the Valuers Act Cap 532 of the Laws of Kenya and Full Members of the Institution of Surveyors of Kenya (ISK), adhering to International Valuation Standards (IVS).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  2. Bases of Value & Constitutional Protections
                </h3>
                <p>
                  Valuation figures conform to Article 40 of the Constitution of Kenya 2010 and IVS definitions, including Market Value (MV), Forced Sale Value (FSV), and Gross Current Replacement Cost (GCRC).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  3. Client Warranties & Inspection Scope
                </h3>
                <p>
                  Clients warrant that supplied Title Deeds, Certificates of Lease, Registry Index Maps, and encumbrance disclosures are complete and accurate. Physical inspections are non-invasive visual assessments unless contracted otherwise.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  4. Professional Fees & Third-Party Reliance
                </h3>
                <p>
                  Fees are assessed in accordance with the Valuers (Remuneration) Order Laws of Kenya or written engagement letters. Reports are confidential and issued strictly for the named client and declared purpose.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-semibold text-[#054457]">
                  5. Dispute Resolution & Governing Law
                </h3>
                <p>
                  Disputes are resolved through mutual conciliation and, if unresolved within 30 days, binding arbitration under the Arbitration Act, Cap 49 of the Laws of Kenya, governed by the Laws of the Republic of Kenya.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 text-xs">
          <span className="text-slate-500">Amor Valuers Limited · Nairobi, Kenya</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-[#054457] border border-slate-200 rounded-md font-medium transition-colors"
            >
              {copied ? 'Link Copied' : 'Copy Link'}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-[#054457] hover:bg-[#043645] text-white font-medium rounded-md transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
