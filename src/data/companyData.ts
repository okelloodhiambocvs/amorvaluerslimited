import { ServiceItem, IndustryItem, ProjectCaseStudy, TeamMember, OfficeLocation, ArticleItem, Testimonial } from '../types';
import willisImg from '../assets/images/willis_misisare_portrait_1785242324288.jpg';
import abelImg from '../assets/images/abel_onyango_portrait_1785242337777.jpg';
import davidImg from '../assets/images/david_mwangi_portrait_1785242351563.jpg';
import susanImg from '../assets/images/susan_karani_portrait_1785242363527.jpg';
import eteImg from '../assets/images/ete_omondi_portrait_1785242376572.jpg';

export const COMPANY_DETAILS = {
  name: 'AMOR VALUERS LIMITED',
  shortName: 'Amor Valuers',
  tagline: 'Property Valuation | Real Estate Consultancy | Asset Valuation | Environmental & Development Advisory',
  heroSubtitle: 'Precision That Defines Property Value. Professional valuation, consultancy, and property advisory services trusted across Kenya.',
  phone1: '0710 157 145',
  phone2: '0711 587 775',
  phoneRaw1: '+254710157145',
  phoneRaw2: '+254711587775',
  email: 'amorvaluersltd@gmail.com',
  workingHours: {
    weekdays: 'Monday – Friday: 8:00 AM – 5:00 PM',
    saturday: 'Saturday: 9:00 AM – 1:00 PM',
    sunday: 'Sunday: Closed'
  },
  offices: [
    {
      id: 'nairobi',
      city: 'Nairobi',
      building: 'Valuation Plaza, 4th Floor, Upper Hill',
      address: 'Hospital Road, P.O. Box 48201 - 00100, Nairobi',
      phone1: '0710 157 145',
      phone2: '0711 587 775',
      email: 'amorvaluersltd@gmail.com',
      isHeadquarters: true,
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.277413643714!2d36.8122!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d22f28f0ad%3A0x23df812c7bb1108d!2sUpper%20Hill%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske',
      manager: 'Lead Land Economist & VRB Member'
    },
    {
      id: 'kisumu',
      city: 'Kisumu',
      building: 'Mega City Complex, 2nd Floor',
      address: 'Nairobi-Kisumu Highway, Kisumu Central',
      phone1: '0710 157 145',
      phone2: '0711 587 775',
      email: 'amorvaluersltd@gmail.com',
      isHeadquarters: false,
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31918.067300305892!2d34.7500!3d-0.0917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182aa4c5387d83f5%3A0x6b44781d4a8e2d43!2sKisumu%2C%20Kenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske',
      manager: 'Western Region Operations Manager'
    },
    {
      id: 'eldoret',
      city: 'Eldoret',
      building: 'Kenyatta Street Tower, 3rd Floor',
      address: 'Kenyatta Street, Eldoret CBD',
      phone1: '0710 157 145',
      phone2: '0711 587 775',
      email: 'amorvaluersltd@gmail.com',
      isHeadquarters: false,
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31915.223400000000!2d35.2698!3d0.5143!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1781010375932599%3A0x656e18f2f6bf4801!2sEldoret%2C%20Kenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske',
      manager: 'Rift Valley Regional Valuer'
    },
    {
      id: 'mombasa',
      city: 'Mombasa',
      building: 'Coastal Arc Arcade, 5th Floor',
      address: 'Nkrumah Road, Mombasa Island',
      phone1: '0710 157 145',
      phone2: '0711 587 775',
      email: 'amorvaluersltd@gmail.com',
      isHeadquarters: false,
      mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31871.45012345678!2d39.6682!3d-4.0435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184012e78fa034d3%3A0x33e5efaeefdd1b6a!2sMombasa%2C%20Kenya!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske',
      manager: 'Coast Region Advisory Lead'
    }
  ] as OfficeLocation[]
};

export const STATS = [
  { label: 'Service Areas Across Kenya', value: '20+' },
  { label: 'Nationwide Presence', value: '4 Hubs' },
  { label: 'Licensed VRB/ISK Valuers', value: '100% Certified' },
  { label: 'Turnaround Accuracy Rate', value: '99.8%' },
  { label: 'Government & Corporate Clients', value: '50+' },
  { label: 'Valuation Portfolio Value', value: 'KES 250B+' }
];

export const CLIENT_INSTITUTIONS = [
  'World Bank',
  'National Irrigation Authority',
  'Ministry of Lands & Physical Planning',
  'Kenya Ports Authority (KPA)',
  'Kenya Civil Aviation Authority (KCAA)',
  'Communication Authority of Kenya (CA)',
  'National Housing Corporation (NHC)',
  'Kenyatta International Convention Centre (KICC)',
  'National Environmental Management Authority (NEMA)',
  'County Governments (Nairobi, Kisumu, Uasin Gishu, Mombasa, etc.)',
  'Agricultural Society of Kenya (ASK)',
  'Kenya Industrial Estates (KIE)',
  'Ministry of Water, Sanitation & Irrigation'
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'property-valuation',
    title: 'Property Valuation',
    category: 'Valuation',
    popular: true,
    shortDesc: 'Independent statutory & market valuation for land, residential, commercial, and industrial developments nationwide.',
    fullDesc: 'Amor Valuers Limited delivers rigorous, legally defensible property valuation reports complying with the Valuers Act Cap 532, ISK Valuation Standards, and International Valuation Standards (IVS). Our reports support bank mortgage approvals, compulsory land acquisition, financial reporting, estate planning, and litigation.',
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Bank Panel & Court Accepted Documentation',
      'Compliance with International Valuation Standards (IVS)',
      'GIS & Satellite Mapping Precision',
      'Turnaround in as fast as 48 hours for standard residential'
    ],
    process: [
      { step: 1, title: 'Inquiry & Document Review', desc: 'Title deed, search certificate, and architectural plans review.' },
      { step: 2, title: 'On-Site Property Inspection', desc: 'Detailed spatial measurements, structural audit, and neighborhood analysis.' },
      { step: 3, title: 'Market Data Triangulation', desc: 'Analysis of recent registered sales transactions, lease yields, and land economics.' },
      { step: 4, title: 'Report Certification', desc: 'Full VRB-stamped valuation report delivered in digital & hard copy formats.' }
    ],
    industriesServed: ['Financial Institutions', 'Government', 'Private Investors', 'Law Firms', 'Developers'],
    faqs: [
      { question: 'What documents do I need for a property valuation?', answer: 'You require a clear copy of the Title Deed, an official Search Certificate from the Land Registry (not older than 3 months), Mutation form (for land/plots), and owner identification.' },
      { question: 'How long does a valuation report take?', answer: 'Standard residential property valuations take 48–72 hours following inspection. Complex commercial, agricultural, or industrial properties take 3–5 working days.' }
    ]
  },
  {
    id: 'asset-valuation',
    title: 'Asset Valuation',
    category: 'Valuation',
    popular: true,
    shortDesc: 'Comprehensive valuation of plant, machinery, heavy equipment, office fleets, motor vehicles, and infrastructure assets.',
    fullDesc: 'We specialize in physical and financial auditing of capital assets for balance sheet updating, IFRS compliance, insurance coverage, asset collateralization, merger & acquisition, and tax depreciation schedules.',
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Accurate Depreciated Replacement Cost (DRC) calculation',
      'Asset Tagging & Barcode/QR Integration',
      'Physical Condition Verification & Obsolescence Assessment',
      'Audit & IFRS 16 Standards Compliance'
    ],
    process: [
      { step: 1, title: 'Asset Inventory Listing', desc: 'Categorization of machinery, serial numbers, and acquisition history.' },
      { step: 2, title: 'Technical Inspection', desc: 'Assessment of operational state, maintenance history, and economic life span.' },
      { step: 3, title: 'Replacement & Residual Valuation', desc: 'Global equipment benchmarking and local salvage market analysis.' },
      { step: 4, title: 'Comprehensive Register & Report', desc: 'Categorized asset register with financial valuation schedule.' }
    ],
    industriesServed: ['Manufacturing', 'Agriculture', 'Hospitals', 'Infrastructure', 'Government'],
    faqs: [
      { question: 'Do you valuate specialized industrial machinery?', answer: 'Yes. Our senior asset specialists possess deep expertise across agricultural processing plants, medical equipment, power generation, maritime vessels, and civil engineering machinery.' }
    ]
  },
  {
    id: 'property-consultancy',
    title: 'Property Consultancy',
    category: 'Consultancy',
    popular: false,
    shortDesc: 'Strategic advisory, development appraisal, highest-and-best-use studies, and real estate investment modeling.',
    fullDesc: 'Amor Valuers Limited guides institutional developers, funds, and landowners through strategic property lifecycle decisions. We analyze spatial urban economics, zoning guidelines, demographic shifts, and financial returns to unlock optimal land value.',
    iconName: 'Compass',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Highest and Best Use (HBU) Optimization',
      'Financial Feasibility & IRR Sensitivity Modeling',
      'Joint Venture (JV) Structure Advisory',
      'Urban Planning & Zoning Advisory'
    ],
    process: [
      { step: 1, title: 'Site Selection & Macro Analysis', desc: 'Evaluating location dynamics and infrastructure connectivity.' },
      { step: 2, title: 'Financial Modeling', desc: 'NPV, IRR, Payback Period, and Sensitivity Scenarios under varying market yields.' },
      { step: 3, title: 'Risk Mitigation Strategy', desc: 'Identifying legal, environmental, and spatial absorption bottlenecks.' },
      { step: 4, title: 'Strategic Roadmap Presentation', desc: 'Executive deck & full technical advisory report.' }
    ],
    industriesServed: ['Developers', 'Private Investors', 'Corporate Organizations', 'NGOs'],
    faqs: [
      { question: 'What is a Highest and Best Use (HBU) study?', answer: 'An HBU analysis identifies the physically possible, legally permissible, financially feasible, and maximally productive development option for a parcel of land.' }
    ]
  },
  {
    id: 'estate-management',
    title: 'Estate & Property Management',
    category: 'Management',
    popular: true,
    shortDesc: 'End-to-end administration of commercial office towers, residential estates, shopping centers, and industrial parks.',
    fullDesc: 'We maximize net operating income (NOI) and preserve capital value for property owners through proactive facility maintenance, lease administration, rent collection, tenant relationship management, and utility billing.',
    iconName: 'Building',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'High Occupancy Rates & Quality Tenant Retention',
      'Automated Rent Collection & Disbursement Systems',
      'Preventative Facility & Mechanical Engineering Audits',
      'Strict Compliance with Environmental & Safety Codes'
    ],
    process: [
      { step: 1, title: 'Property Onboarding', desc: 'Condition audit, inventory registration, and tenancy contract review.' },
      { step: 2, title: 'Tenant Engagement & Billing', desc: 'Automated invoice dispatch and rent escrow accounting.' },
      { step: 3, title: 'Facility Maintenance', desc: 'Contractor management, elevator/HVAC servicing, security & cleaning.' },
      { step: 4, title: 'Owner Financial Reporting', desc: 'Monthly cash flow, variance analysis, and operational summary dispatches.' }
    ],
    industriesServed: ['Corporate Organizations', 'Developers', 'Private Investors', 'Institutional Landlords'],
    faqs: [
      { question: 'How do you handle tenant default or late payments?', answer: 'We maintain clear, legally compliant tenancy contracts with structured dispute resolution and automated reminder channels before legal escalations.' }
    ]
  },
  {
    id: 'environmental-consultancy',
    title: 'Environmental Consultancy (EIA & Audits)',
    category: 'Environmental',
    popular: true,
    shortDesc: 'NEMA-certified Environmental Impact Assessments (EIA), audits, compliance monitoring, and sustainability advisory.',
    fullDesc: 'As accredited NEMA Lead Experts, Amor Valuers Limited conducts comprehensive Environmental Impact Assessments (EIA), Environmental Audits (EA), Strategic Environmental Assessments (SEA), and ESG compliance frameworks for projects across Kenya.',
    iconName: 'Leaf',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Fast-track NEMA License Acquisition',
      'Risk Reduction in High-Capital Infrastructure',
      'Full ESG & Sustainability Alignment',
      'Community Engagement & Public Hearing Oversight'
    ],
    process: [
      { step: 1, title: 'Environmental Screening & Scoping', desc: 'Initial baseline studies and terms of reference (TOR) submission.' },
      { step: 2, title: 'Field Sampling & Social Impact Analysis', desc: 'Air, noise, water quality sampling and stakeholder consultations.' },
      { step: 3, title: 'Environmental Management Plan (EMP)', desc: 'Designing mitigation measures and monitoring schedules.' },
      { step: 4, title: 'NEMA Submission & Approval', desc: 'Securing official NEMA license certification.' }
    ],
    industriesServed: ['Government', 'Infrastructure', 'Manufacturing', 'Developers', 'Agriculture'],
    faqs: [
      { question: 'Is an EIA mandatory for all development projects in Kenya?', answer: 'Under EMCA Cap 387, projects specified in the Second Schedule (construction, infrastructure, industrial, agricultural, energy) require an EIA study prior to commencement.' }
    ]
  },
  {
    id: 'resettlement-action-plans',
    title: 'Resettlement Action Plans (RAP)',
    category: 'Environmental',
    popular: false,
    shortDesc: 'Social impact analysis, compensation matrices, and community resettlement advisory for linear & mega infrastructure projects.',
    fullDesc: 'We assist international development banks, national government authorities, and concessionaires in formulating Resettlement Action Plans (RAP) aligned with World Bank Safeguard Policies (OP 4.12), IFC Performance Standard 5, and Kenyan Land Laws.',
    iconName: 'Users',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Compliance with IFC Performance Standard 5 & World Bank Safeguards',
      'Socio-Economic Household Baseline Surveys',
      'Fair, transparent land and structure replacement cost matrices',
      'Grievance Redress Mechanism (GRM) Architecture'
    ],
    process: [
      { step: 1, title: 'Census & Asset Inventory', desc: 'Enumerating Project Affected Persons (PAPs) and cataloging structures/crops.' },
      { step: 2, title: 'Valuation & Replacement Cost Matrix', desc: 'Establishing non-depreciated replacement values for assets.' },
      { step: 3, title: 'Public Stakeholder Consultations', desc: 'Facilitating transparent community dialogues and GRM setup.' },
      { step: 4, title: 'RAP Framework Finalization', desc: 'Submission to funding agencies and line ministries.' }
    ],
    industriesServed: ['Government', 'Infrastructure', 'NGOs', 'Development Finance Institutions'],
    faqs: [
      { question: 'What is the difference between market value and replacement cost in RAP?', answer: 'Replacement cost includes the market value of the land or asset plus all transaction costs, demolition, and transport costs without depreciation, enabling PAPs to restore their livelihood.' }
    ]
  },
  {
    id: 'due-diligence',
    title: 'Due Diligence & Title Verification',
    category: 'Consultancy',
    popular: true,
    shortDesc: 'Rigorous legal, spatial, and land ownership searches to protect buyers, banks, and funds from land fraud.',
    fullDesc: 'Navigating Kenya real estate transactions requires uncompromising due diligence. Amor Valuers verifies physical parcel boundaries on ground against survey maps (RJM), inspects Land Registry records, checks for encumbrances, land rates arrears, and land acquisition overlays.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Fraud Elimination & Land Registry Cross-Check',
      'Ground Boundary Verification with Licensed Surveyors',
      'Identification of Hidden Mortgages, Caveats & Rates Arrears',
      'Comprehensive Risk Mitigation Audit Document'
    ],
    process: [
      { step: 1, title: 'Official Search & Registry Audit', desc: 'Verifying white card entries at Survey & Land Registries.' },
      { step: 2, title: 'Physical Boundary Ground Verification', desc: 'Checking beacons, neighboring encroachments, and road reserves.' },
      { step: 3, title: 'County & Utility Search', desc: 'Verifying land rates payments, land rent clearing, and utility wayleaves.' },
      { step: 4, title: 'Final Due Diligence Advisory Certificate', desc: 'Comprehensive verdict on property safety.' }
    ],
    industriesServed: ['Law Firms', 'Private Investors', 'Banks', 'Corporate Organizations'],
    faqs: [
      { question: 'Why is an official search alone not enough for land buying?', answer: 'Official registry searches do not reveal physical boundary disputes, road reserve encroachments, unregistered leases, or fraudulent double allocations that only ground surveys uncover.' }
    ]
  },
  {
    id: 'investment-advisory-feasibility',
    title: 'Investment Advisory & Feasibility Studies',
    category: 'Advisory',
    popular: false,
    shortDesc: 'In-depth market research, financial viability analysis, demand forecasting, and project structuring for mega investments.',
    fullDesc: 'We equip investors and private equity firms with empirical market research, demographic forecasting, and cash flow projections to determine project feasibility across commercial, affordable housing, mixed-use, and industrial asset classes.',
    iconName: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Demographic & Supply-Demand Forecasts', 'DCF Cash Flow & Yield Analysis', 'Capital Allocation Guidance', 'Exit Strategy Structuring'],
    process: [
      { step: 1, title: 'Market Intelligence Gathering', desc: 'Primary research on rental yields, vacancy rates, and pipeline supply.' },
      { step: 2, title: 'Financial Modeling', desc: 'Discounted Cash Flow (DCF), debt coverage ratios, sensitivity tests.' },
      { step: 3, title: 'Risk Sensitivity Analysis', desc: 'Scenario stress testing against inflation, currency, and construction delays.' },
      { step: 4, title: 'Investment Proposal Deck', desc: 'Board-ready investment recommendations.' }
    ],
    industriesServed: ['Private Investors', 'Developers', 'Financial Institutions', 'NGOs'],
    faqs: [
      { question: 'Do you cover regional real estate markets outside Nairobi?', answer: 'Yes. Our regional offices in Kisumu, Eldoret, and Mombasa allow us to conduct direct primary field surveys across all 47 counties in Kenya.' }
    ]
  },
  {
    id: 'asset-tagging',
    title: 'Asset Tagging & Fixed Asset Register',
    category: 'Valuation',
    popular: false,
    shortDesc: 'Physical barcode / QR code tagging, digital cataloging, and fixed asset inventory management.',
    fullDesc: 'We install tamper-evident aluminum, polyester, or RFID tags on corporate equipment, furniture, and IT infrastructure. Combined with our asset valuation software, organizations maintain full audit readiness.',
    iconName: 'QrCode',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Tamper-evident Barcode & QR code installation', 'Reconciliation with accounting ledgers', 'Loss prevention & theft deterrence', 'Seamless external audit compliance'],
    process: [
      { step: 1, title: 'Tagging Protocol Design', desc: 'Establishing asset code schema and locations.' },
      { step: 2, title: 'On-Site Tag Application', desc: 'Affixing durable metallic or barcode tags.' },
      { step: 3, title: 'Data Capture & Scanning', desc: 'Digital recording of condition, model, and department.' },
      { step: 4, title: 'Fixed Asset Register Export', desc: 'Delivery of searchable database and audit report.' }
    ],
    industriesServed: ['Corporate Organizations', 'Hospitals', 'Schools', 'Government', 'NGOs'],
    faqs: [
      { question: 'What type of asset tags do you use?', answer: 'We utilize heavy-duty anodized aluminum tags, destructible vinyl tags, and RFID tags designed to withstand heat, moisture, and chemical exposure.' }
    ]
  },
  {
    id: 'mortgage-valuation',
    title: 'Mortgage Valuation',
    category: 'Valuation',
    popular: true,
    shortDesc: 'Fast-turnaround, bank-approved valuation reports for residential and commercial home loans.',
    fullDesc: 'As empanelled valuers for major commercial banks and microfinance institutions across Kenya, Amor Valuers delivers objective mortgage security valuations specifying Open Market Value (OMV) and Forced Sale Value (FSV).',
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Empanelled with leading Kenyan financial institutions', 'Express 48-hour turnarounds', 'Rigorous Forced Sale Value (FSV) calculations', 'Digital PDF dispatch directly to bank loan officers'],
    process: [
      { step: 1, title: 'Bank Instruction Receipt', desc: 'Direct engagement upon lender instruction.' },
      { step: 2, title: 'Site Inspection', desc: 'Comprehensive photographic and structural audit.' },
      { step: 3, title: 'Comparable Sales Verification', desc: 'Cross-checking recent neighboring transactions.' },
      { step: 4, title: 'Direct Bank Submission', desc: 'Secure dispatch to credit risk committee.' }
    ],
    industriesServed: ['Financial Institutions', 'Private Investors'],
    faqs: [
      { question: 'What is Forced Sale Value (FSV)?', answer: 'FSV represents the estimated amount for which a property could be sold under forced condition, typically calculated at 75% of Open Market Value per CBK guidelines.' }
    ]
  },
  {
    id: 'insurance-valuation',
    title: 'Insurance Valuation',
    category: 'Valuation',
    popular: false,
    shortDesc: 'Accurate Reinstatement Cost Assessment to eliminate under-insurance or over-insurance premiums.',
    fullDesc: 'We assess the full reinstatement value of buildings, plant, and machinery, incorporating current replacement construction costs, demolition fees, professional fees, and inflation provisions.',
    iconName: 'ShieldAlert',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Prevents Average Clause penalties during claims', 'Optimizes premium payments', 'Considers current material & labor costs', 'Approved by leading insurance underwriters'],
    process: [
      { step: 1, title: 'Structural & Machinery Audit', desc: 'Detailed volumetric measuring and specification audit.' },
      { step: 2, title: 'Reinstatement Cost Estimation', desc: 'Applying current Joint Building Council (JBC) construction rates.' },
      { step: 3, title: 'Demolition & Professional Fees Addition', desc: 'Factoring architectural, legal, and debris removal costs.' },
      { step: 4, title: 'Insurance Valuation Certificate', desc: 'Final certified report for underwriter placement.' }
    ],
    industriesServed: ['Insurance', 'Corporate Organizations', 'Hospitals', 'Manufacturing'],
    faqs: [
      { question: 'How often should an insurance valuation be updated?', answer: 'We recommend updating insurance valuations every 2–3 years or immediately following major building alterations or steep building material inflation.' }
    ]
  },
  {
    id: 'compensation-valuation',
    title: 'Compulsory Acquisition & Compensation Valuation',
    category: 'Valuation',
    popular: false,
    shortDesc: 'Valuation for government land acquisition, road reserves, pipelines, and infrastructure expansion projects.',
    fullDesc: 'We protect property owners\' rights during compulsory land acquisition by the National Land Commission (NLC) or government agencies, ensuring full replacement cost, disturbance allowances, and loss of business income calculation under Article 40 of the Kenyan Constitution.',
    iconName: 'Scale',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Constitutional protections under Article 40', 'Disturbance allowance calculation (15% statutory addition)', 'Loss of business goodwill and relocation cost inclusion', 'Expert witness representation at the Environment and Land Court (ELC)'],
    process: [
      { step: 1, title: 'NLC Gazette Review', desc: 'Verifying compulsory acquisition notice and affected parcel coordinates.' },
      { step: 2, title: 'Comprehensive Asset Inspection', desc: 'Valuing land, permanent structures, unexhausted improvements, and crops.' },
      { step: 3, title: 'Disturbance & Income Loss Audit', desc: 'Computing business interruption costs.' },
      { step: 4, title: 'Representation at NLC Inquiries', desc: 'Defending the valuation claim during formal hearings.' }
    ],
    industriesServed: ['Private Investors', 'Government', 'Law Firms', 'Agriculture'],
    faqs: [
      { question: 'Can I challenge the National Land Commission award?', answer: 'Yes. If the NLC compensation award is below fair market replacement cost, you can appeal to the Land Acquisition Tribunal or Environment & Land Court with our independent valuation report.' }
    ]
  },
  {
    id: 'property-agency',
    title: 'Real Estate Agency & Brokerage',
    category: 'Management',
    popular: false,
    shortDesc: 'Professional marketing, buyer representation, and seamless sales/leasing transactions.',
    fullDesc: 'Amor Valuers offers high-integrity real estate agency services for prime commercial office space, industrial warehouses, luxury residential developments, and strategic agricultural land holdings.',
    iconName: 'Key',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Rigorous buyer/seller vetting', 'Market-reflective pricing grounded in valuation data', 'Comprehensive marketing outreach', 'Full legal document management'],
    process: [
      { step: 1, title: 'Property Listing & Valuation Alignment', desc: 'Setting realistic market pricing.' },
      { step: 2, title: 'Multi-Channel Marketing', desc: 'Targeting institutional and high-net-worth buyers.' },
      { step: 3, title: 'Vetted Showings & Offers', desc: 'Managing negotiations and intent letters.' },
      { step: 4, title: 'Closing & Conveyance Support', desc: 'Working with advocates for smooth transfer.' }
    ],
    industriesServed: ['Developers', 'Private Investors', 'Corporate Organizations'],
    faqs: [
      { question: 'What are your agency commission fees?', answer: 'Our agency fees strictly comply with the Estate Agents Act Cap 533 schedules for sales and lease transactions in Kenya.' }
    ]
  }
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'banks',
    name: 'Financial Institutions & Banks',
    iconName: 'Landmark',
    description: 'Trusted collateral valuation for mortgage approvals, asset-based lending, loan restructuring, and bad debt recovery.',
    keyServices: ['Mortgage Security Valuation', 'Forced Sale Assessment', 'Asset Tagging & Collateral Audit'],
    caseHighlight: 'Empanelled with top tier commercial banks in Kenya with over KES 100 Billion in loan security valuations.',
    image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'government',
    name: 'Government Agencies & Ministries',
    iconName: 'Building',
    description: 'Public asset inventory, compulsory acquisition valuation, rating assessment, and infrastructure resettlement planning.',
    keyServices: ['Compulsory Acquisition Valuation', 'Resettlement Action Plans (RAP)', 'Asset Valuation Registers'],
    caseHighlight: 'Executed valuations for National Irrigation Authority, Ministry of Lands, KPA, and KCAA.',
    image: 'https://images.unsplash.com/photo-1523292562811-8fa7962a78c8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'county-governments',
    name: 'County Governments',
    iconName: 'MapPin',
    description: 'Valuation roll formulation, municipal rating assessments, county asset registers, and public project EIA studies.',
    keyServices: ['Rating Valuation & Valuation Rolls', 'County Asset Audits', 'Environmental Impact Studies'],
    caseHighlight: 'Formulated statutory valuation rolls and asset databases for major county headquarters across Kenya.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'insurance',
    name: 'Insurance Companies & Underwriters',
    iconName: 'Shield',
    description: 'Accurate replacement cost appraisals for commercial property, industrial machinery, and claim loss adjustments.',
    keyServices: ['Reinstatement Cost Valuation', 'Machinery Risk Assessment', 'Post-Loss Damage Audits'],
    caseHighlight: 'Helped major insurers accurately price risk for heavy industrial plants and commercial skyscrapers.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'law-firms',
    name: 'Law Firms & Advocates',
    iconName: 'Scale',
    description: 'Independent expert witness testimony, probate asset valuation, matrimonial division, and land dispute resolution.',
    keyServices: ['Probate & Administration Valuation', 'Expert Witness Court Testimony', 'Property Due Diligence'],
    caseHighlight: 'Provided court-accepted expert valuation reports for complex High Court & ELC land litigation cases.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'developers',
    name: 'Property Developers',
    iconName: 'HardHat',
    description: 'Highest-and-best-use studies, project feasibility, joint venture structuring, and NEMA EIA licensing.',
    keyServices: ['Development Feasibility Studies', 'NEMA EIA Approvals', 'Estate Management'],
    caseHighlight: 'Guided residential and mixed-use developers in Nairobi, Eldoret, and Mombasa from acquisition to exit.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ngos',
    name: 'NGOs & Development Partners',
    iconName: 'Globe',
    description: 'Social impact assessments, land acquisition safeguards, and facility valuations for international organizations.',
    keyServices: ['Resettlement Action Plans', 'Asset Management', 'Environmental Audits'],
    caseHighlight: 'Delivered safeguard reports compliant with World Bank and African Development Bank standards.',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'hospitals',
    name: 'Healthcare & Hospitals',
    iconName: 'Activity',
    description: 'Specialized medical equipment valuation, hospital building appraisal, and NEMA bio-waste environmental audits.',
    keyServices: ['Medical Equipment Asset Valuation', 'Hospital Facility Valuation', 'NEMA Bio-Hazard Audits'],
    caseHighlight: 'Valuated specialized MRI, CT-Scan, and modern clinical assets for private & regional referral facilities.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop'
  }
];



export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Okoth Martin Achieng',
    title: 'Registered Valuer & Director (Prizeman Realtors Ltd)',
    qualification: 'B.Sc. Real Estate (Hons) (UoN), Post-Grad Dip ISK, VRB Registered Valuer, MISK',
    experienceYears: 9,
    bio: 'Holds a Bachelor degree in Real Estate from the University of Nairobi (2012-2016) and a Post-Graduate Diploma from ISK. Has worked across public and private sectors in Kenya, undertaking major valuation assignments in asset valuation, rating, stamp duty, insurance, mortgage, and open market valuation. Director at Prizeman Realtors Limited, Registered and Licensed practicing Valuer with the Valuers Registration Board, and Full Member of the Institution of Surveyors of Kenya.',
    expertise: ['Asset Valuation', 'Rating & Stamp Duty', 'Insurance & Mortgage Valuation', 'Open Market Valuation', 'Estate Management'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    email: 'amorvaluersltd@gmail.com',
    vrbLicense: 'VRB Registered & Licensed Valuer',
    isLeadership: true,
    education: [
      'Post-Graduate Diploma - Institution of Surveyors of Kenya (ISK-Kenya), 2021-2022',
      'Bachelor of Real Estate (Hons) - Second Class Honors, University of Nairobi, 2012-2016',
      'Kenya Certificate of Secondary Education (KCSE) - Ramba Boys High School (A-), 2007-2010'
    ],
    memberships: [
      'Registered & Licensed Practicing Valuer - Valuers Registration Board (VRB)',
      'Full Member - Institution of Surveyors of Kenya (VEMS Chapter), 2023-date',
      'Graduate Member - ISK (2018-2022)',
      'Student Member - ISK (2012-2016)'
    ],
    nationality: 'Kenyan'
  },
  {
    id: 'team-2',
    name: 'Robert Ouko Oloo',
    title: 'Registered Valuer & Director (Prizeman Realtors Ltd)',
    qualification: 'B.Sc. Real Estate (Hons) (UoN), Post-Grad Dip ISK, VRB Registered Valuer, MISK',
    experienceYears: 10,
    bio: 'Over 10 years of experience as a qualified land and property Valuer. Possesses wide experience in valuation acquired while working with various real estate firms in Kenya and non-governmental organizations in various African countries as a Lead Valuer. Holds a Bachelor degree in Real Estate from the University of Nairobi and Post-Graduate Diploma from ISK. Experienced in handling instructions for private individuals, government bodies, and financial institutions.',
    expertise: ['Property & Land Valuation', 'Lead Valuer - Pan-African NGOs', 'Mortgage & Bank Securities', 'Statutory Valuation', 'Real Estate Consultancy'],
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
    email: 'amorvaluersltd@gmail.com',
    vrbLicense: 'VRB Registered Valuer',
    isLeadership: true,
    education: [
      'Post-Graduate Diploma - Institution of Surveyors of Kenya (ISK-Kenya), 2022-2023',
      'Bachelor of Real Estate (Hons) - Second Class Honors, University of Nairobi, 2012-2016',
      'Kenya Certificate of Secondary Education (KCSE) - Kanga Boys High School (A-), 2007-2010'
    ],
    memberships: [
      'Full Member - Institution of Surveyors of Kenya (VEMS Chapter), 2024-date',
      'Qualified & Practicing Land & Property Valuer (VRB)',
      'Graduate Member - ISK (2018-2024)',
      'Student Member - ISK (2012-2016)'
    ],
    nationality: 'Kenyan'
  },
  {
    id: 'team-3',
    name: 'Patrick Agutu',
    title: 'Financial Expert & Senior Consultant',
    qualification: 'B.Sc. Business Administration (USIU), Dip. Business Management (KIM), CPA-K, ICPAK Member',
    experienceYears: 15,
    bio: 'Senior consultant with wide experience in institutional budgeting, preparation of Annual Accounts, Budget Management, Financial Advisory, and External and Internal Audits. Holds a Bachelor of Science in Business Administration from USIU, National Diploma in Business Management from KIM, and is a Certified Public Accountant of Kenya (CPA-K) and member of ICPAK.',
    expertise: ['Financial Advisory & Audit', 'Institutional Budgeting', 'Annual Accounts Preparation', 'Budget Management', 'Internal Controls'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
    email: 'amorvaluersltd@gmail.com',
    isLeadership: true,
    education: [
      'Bachelor of Science in Business Administration (BSc. BS Admin) - United States International University (USIU)',
      'National Diploma in Business Management - Kenya Institute of Management (KIM)'
    ],
    memberships: [
      'Certified Public Accountant of Kenya (CPA-K)',
      'Member - Institute of Certified Public Accountants of Kenya (ICPAK)'
    ]
  },
  {
    id: 'team-4',
    name: 'Belinda Awuor Nyakinya',
    title: 'RAP Expert & Lead NEMA & Social Safeguards Specialist',
    qualification: 'M.Sc. Environmental Studies (Tongji Univ / UNEP), B.Sc. Environmental Studies (KU), NEMA Lead Expert',
    experienceYears: 12,
    bio: 'Spearheads Resettlement Action Plans (RAP), Environmental & Social Impact Assessments (ESIA), and Social Safeguards. Master of Science in Environmental Studies from UNEP School for Environment & Sustainable Development at Tongji University, Shanghai, China, and B.Sc. from Kenyatta University. NEMA Certified Lead Expert with extensive field experience leading RAP and ESIA for major infrastructure and municipal developments across Kenya.',
    expertise: ['Resettlement Action Plans (RAP)', 'Environmental Impact Assessments (EIA/ESIA)', 'NEMA Compliance', 'Social Safeguards', 'Socio-Economic Feasibility'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    email: 'amorvaluersltd@gmail.com',
    isLeadership: true,
    education: [
      'M.Sc. Environmental Studies - UNEP School for Environment and Sustainable Development, Tongji University, Shanghai, China',
      'B.Sc. Environmental Studies - Kenyatta University'
    ],
    memberships: [
      'NEMA Certified Lead Expert',
      'Social Safeguards Specialist'
    ],
    assignmentsHandled: [
      'RAP Makasembo Estate Decommissioning and Development by LAPFUND',
      'ESIA Makasembo Estate Decommissioning by LAPFUND',
      'ESIA Civil works: Gravel roads, Bitumen Roads and Bridges, County Government of Kisumu',
      'ESIA Non-Motorised Transport - Kenya Urban Support Program (KUSP), Kisumu',
      'RAP studies & ESMP Review for KUP building and Civil Works project under AWEMAC',
      'ESIA for storm water drainage works for Kisumu, Eldoret and Kericho under Aquaclean Services'
    ]
  },
  {
    id: 'team-5',
    name: 'Brayan Okello Odhiambo',
    title: 'Communication, Marketing & PR Officer',
    qualification: 'B.A. Communication & Media Technology with IT (Maseno University)',
    experienceYears: 9,
    bio: 'Over 9 years of experience in strategic communications, public relations, corporate brand marketing, proposal development, and grant writing. Combines practical entrepreneurial experience as Founder of House Ventures Consultancy with extensive community mobilization, fundraising, and project facilitation. Successfully implemented the PLEAD project under Amkeni Wakenya and UNDP in Kisumu County, and has executed high-impact proposals and marketing strategies for premier institutions including Kenya Women Teachers Association (KEWOTA), Wamae and Allen Advocates, Infomax Media, ENA Coach Foundation, and Drip Lounge.',
    expertise: ['Strategic Communications', 'Public Relations (PR)', 'Proposal & Grant Writing', 'Brand Marketing', 'Fundraising & Stakeholder Engagement', 'Youth Training & Facilitation'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
    email: 'okelloodhiambocvs@gmail.com',
    isLeadership: false,
    education: [
      'Bachelor of Arts in Communication and Media Technology with IT - Maseno University (2011–2015)',
      'Proposal Writing & Grant Seeking Essentials Certifications - Cornerstone OnDemand Foundation (2023)',
      'Fundraising Essentials & Nonprofit Storytelling Certificates - Cornerstone OnDemand Foundation (2023)',
      'Certified Peer Educator - I Choose Life Kenya & National AIDS Control Council (2013)'
    ],
    assignmentsHandled: [
      'Implemented PLEAD (Programme for Legal Empowerment and Aid Delivery) project under Amkeni Wakenya and UNDP in Kisumu County',
      'Developed comprehensive project proposals & marketing strategies for Kenya Women Teachers Association (KEWOTA)',
      'Formulated strategic marketing strategies, corporate profiles & PR proposals for Wamae and Allen Advocates',
      'Executed strategic proposals, marketing strategies & PR campaigns for Infomax Media',
      'Delivered grant proposals, corporate profiles & branding strategies for ENA Coach Foundation & Drip Lounge',
      'Organized & facilitated Community Legal Aid Clinics expanding access to justice under National Legal Aid Act 2016',
      'Founder of House Ventures Consultancy — provided strategic documentation, professional branding & career advisory for 120+ professionals'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'Amor Valuers Limited delivered a thorough asset valuation and spatial mapping report for our national irrigation scheme infrastructure on tight deadlines. Their technical competence, precision, and professionalism were outstanding.',
    author: 'Abel Onyango',
    role: 'Director of Assets & Infrastructure',
    organization: 'National Infrastructure & Irrigation Authority',
    avatar: abelImg,
    rating: 5,
    sector: 'Government'
  },
  {
    id: 'test-2',
    quote: 'When evaluating multi-million dollar mortgage security portfolios, accuracy and independence are non-negotiable. Willis Misisare and our credit committee rely on Amor Valuers for well-substantiated, IVS-compliant valuation reports that pass every audit.',
    author: 'Willis Misisare',
    role: 'Senior Credit Risk Manager',
    organization: 'Tier-1 Commercial Banking Group',
    avatar: willisImg,
    rating: 5,
    sector: 'Banking'
  },
  {
    id: 'test-3',
    quote: 'We retained Amor Valuers for a critical land due diligence audit before acquiring 50 acres for a commercial business park. David Mwangi and our investment team were blown away by their boundary verification and title search speed.',
    author: 'David Mwangi',
    role: 'Managing Director',
    organization: 'East Africa Real Estate & Property Partners',
    avatar: davidImg,
    rating: 5,
    sector: 'Private Equity'
  },
  {
    id: 'test-4',
    quote: 'Amor Valuers conducted a full Environmental Impact Assessment (EIA) for our mixed-use tower development in Westlands, Nairobi. Susan Karani and our project execution team secured NEMA approval seamlessly and ahead of schedule.',
    author: 'Susan Karani',
    role: 'Chief Operations Officer',
    organization: 'Apex Heights Development Group',
    avatar: susanImg,
    rating: 5,
    sector: 'Environmental & NEMA'
  },
  {
    id: 'test-5',
    quote: 'Prompt, professional, and deeply knowledgeable about local market trends across Kisumu and Western Kenya. Ete Omondi and our engineering directors found their plant and heavy machinery valuation report indisputable.',
    author: 'Ete Omondi',
    role: 'General Manager',
    organization: 'Highland Agro-Processing & Industrial Enterprise',
    avatar: eteImg,
    rating: 5,
    sector: 'Plant & Machinery'
  }
];

export const FAQS = [
  {
    question: 'Why choose Amor Valuers Limited over other valuation firms in Kenya?',
    answer: 'Amor Valuers Limited brings together VRB-registered land economists, NEMA-certified lead experts, and experienced asset engineers under one roof. With regional offices in Nairobi, Kisumu, Eldoret, and Mombasa, we offer nationwide coverage, strict IVS compliance, GIS-backed spatial accuracy, and fast turnaround times.'
  },
  {
    question: 'Are your valuation reports accepted by major Kenyan banks and courts?',
    answer: 'Yes. Our valuation reports strictly adhere to the Valuers Act Cap 532, ISK Valuation Standards, and International Valuation Standards (IVS). They are recognized and accepted by commercial banks, microfinance lenders, government ministries, insurance underwriters, and the Environment and Land Court (ELC).'
  },
  {
    question: 'What documents are required for a property valuation in Kenya?',
    answer: 'Standard required documentation includes a copy of the Title Deed or Certificate of Lease, an Official Registry Search (Ardhisasa / Ministry of Lands), Deed Plan / Cadastral Map, KRA PIN & ID copy of the registered owner, and latest land rates & ground rent clearance certificates.'
  },
  {
    question: 'How long does a property valuation take from inspection to report delivery?',
    answer: 'Standard residential and commercial valuations typically take 2 to 4 business days following on-site physical inspection and search verification at the Ministry of Lands. Urgent mortgage valuation reports can be expedited within 48 hours.'
  },
  {
    question: 'How are valuation fees calculated in Kenya?',
    answer: 'Valuation fees in Kenya are regulated under the Valuers Act Cap 532 Scale of Fees and depend on the property category, location, and total assessed open market value. You can use our online Valuation Fee Estimator or request a formal quotation.'
  },
  {
    question: 'Which counties and regions in Kenya do you cover?',
    answer: 'We provide nationwide coverage across all 47 counties in Kenya. Our physical regional offices in Nairobi (Headquarters), Kisumu, Eldoret, and Mombasa enable rapid on-site inspection deployment anywhere in the country.'
  },
  {
    question: 'Do you conduct Environmental Impact Assessments (EIA) & NEMA Audits?',
    answer: 'Yes. Our in-house NEMA-accredited Lead Experts conduct full EIA studies, environmental audits, strategic environmental assessments (SEA), and occupational health & safety audits for real estate, commercial, and industrial developments.'
  },
  {
    question: 'How do I request an urgent valuation or formal advisory quote?',
    answer: 'You can request a valuation instantly by clicking "Get a Valuation" on our website, sending a message via our sticky WhatsApp button, emailing us at amorvaluersltd@gmail.com, or calling direct lines 0710 157 145 or 0711 587 775.'
  }
];
