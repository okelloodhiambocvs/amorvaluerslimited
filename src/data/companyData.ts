import { ServiceItem, IndustryItem, TeamMember, OfficeLocation } from '../types';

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
    fullDesc: 'Amor Valuers Limited delivers rigorous, legally defensible property valuation reports complying with the Valuers Act Cap 532, Institution of Surveyors of Kenya (ISK) standards, and International Valuation Standards (IVS). Our licensed valuers assess agricultural land, residential estates, commercial office towers, mixed-use developments, and industrial warehouses across all 47 counties.',
    overviewParagraphs: [
      'Every report establishes defensible Open Market Value (OMV), Forced Sale Value (FSV), rental value, or statutory rating value supported by empirical sales evidence, verified land registry searches, and GIS boundary audits.',
      'Our valuations are widely accepted by commercial banks, SACCOs, the Environment and Land Court (ELC), probate registries, Kenya Revenue Authority (KRA), corporate auditors, and private investors.'
    ],
    iconName: 'Building2',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Bank Panel & Court Accepted Documentation',
      'Compliance with International Valuation Standards (IVS)',
      'GIS & Satellite Mapping Precision',
      'Turnaround in as fast as 48 hours for standard residential'
    ],
    process: [
      {
        step: 1,
        title: 'Title Verification & Statutory Scoping',
        desc: 'We examine copies of title deeds, official Ardhisasa and Ministry of Lands registry searches, cadastral deed plans, and county zoning ordinances to confirm legal tenure, acreage, and any registered encumbrances.'
      },
      {
        step: 2,
        title: 'Site Inspection & Market Triangulation',
        desc: 'Our registered valuers conduct on-site physical measurements, structural condition audits, and neighborhood checks while triangulating recent verified comparable sales, rental yields, and construction cost indices.'
      },
      {
        step: 3,
        title: 'Valuation Modeling & VRB Sign-Off',
        desc: 'Applying Direct Market Comparison, Income Capitalization, or Depreciated Replacement Cost methodologies, every report undergoes dual-tier peer review before final sealing and dispatch.'
      }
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
    fullDesc: 'We specialize in the physical inspection and financial valuation of movable and fixed capital assets for balance sheet reporting, IFRS 16 and IAS 16 compliance, insurance placement, collateralized lending, mergers and acquisitions, and disposal planning.',
    overviewParagraphs: [
      'Our asset valuation team assesses manufacturing lines, agricultural processing plants, hospital diagnostic equipment, earthmoving machinery, motor vehicle fleets, and corporate IT infrastructure across Kenya.',
      'By reconciling physical plant conditions against current Original Equipment Manufacturer (OEM) replacement benchmarks, we help boards, financial auditors, and lenders establish defensible fair market and depreciated replacement values.'
    ],
    iconName: 'Cpu',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Accurate Depreciated Replacement Cost (DRC) calculation',
      'Asset Tagging & Barcode/QR Integration',
      'Physical Condition Verification & Obsolescence Assessment',
      'Audit & IFRS 16 Standards Compliance'
    ],
    process: [
      {
        step: 1,
        title: 'Asset Ledger & Inventory Audit',
        desc: 'We reconcile existing accounting fixed asset schedules against physical plant, machinery, fleets, and office equipment, recording serial numbers, model specifications, and commissioning history.'
      },
      {
        step: 2,
        title: 'Technical Condition & Obsolescence Check',
        desc: 'Our asset specialists inspect operational performance, maintenance logs, remaining useful economic life, and any physical wear or technological obsolescence across active equipment.'
      },
      {
        step: 3,
        title: 'DRC Modeling & IFRS Asset Register',
        desc: 'Benchmarking global OEM replacement pricing and local resale markets, we compute Depreciated Replacement Cost and Fair Value and deliver an audit-ready valuation report and categorized schedule.'
      }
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
    fullDesc: 'Amor Valuers Limited guides institutional developers, real estate funds, corporate occupiers, and private landowners through high-stakes property lifecycle and land-use decisions across East Africa.',
    overviewParagraphs: [
      'We evaluate urban land economics, county physical planning regulations, demographic absorption trends, and capital efficiency to identify the most profitable and sustainable development strategy for every parcel.',
      'From Highest and Best Use (HBU) analysis to joint-venture structuring and portfolio optimization, our recommendations equip decision-makers with clear financial metrics before committing development capital.'
    ],
    iconName: 'Compass',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Highest and Best Use (HBU) Optimization',
      'Financial Feasibility & IRR Sensitivity Modeling',
      'Joint Venture (JV) Structure Advisory',
      'Urban Planning & Zoning Advisory'
    ],
    process: [
      {
        step: 1,
        title: 'Site Economics & Zoning Analysis',
        desc: 'We evaluate site accessibility, infrastructure capacity, county zoning bylaws, and surrounding commercial or residential demand to establish what development options are legally permissible and physically viable.'
      },
      {
        step: 2,
        title: 'Highest-and-Best-Use & Yield Modeling',
        desc: 'Testing alternative development mixes through Discounted Cash Flow (DCF), Internal Rate of Return (IRR), and Net Present Value (NPV) scenarios, we quantify returns under varying yield and absorption assumptions.'
      },
      {
        step: 3,
        title: 'Strategic Advisory & JV Roadmap',
        desc: 'We deliver an executive technical report detailing recommended product mix, phasing schedule, joint-venture equity ratios, and risk mitigation strategies ready for board or financier review.'
      }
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
    fullDesc: 'We protect capital value and maximize Net Operating Income (NOI) for institutional and private landlords through disciplined administration of commercial office buildings, retail malls, residential estates, and industrial parks.',
    overviewParagraphs: [
      'Our estate management practice handles the full operational cycle—from tenant vetting and lease negotiation to rent collection, service-charge accounting, utility reconciliation, and preventive engineering maintenance.',
      'Property owners receive transparent monthly cash-flow statements, variance reports, and proactive occupancy strategies designed to sustain high tenant retention and long-term asset appreciation.'
    ],
    iconName: 'Building',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'High Occupancy Rates & Quality Tenant Retention',
      'Automated Rent Collection & Disbursement Systems',
      'Preventative Facility & Mechanical Engineering Audits',
      'Strict Compliance with Environmental & Safety Codes'
    ],
    process: [
      {
        step: 1,
        title: 'Property Onboarding & Lease Audit',
        desc: 'We perform an initial structural and mechanical condition survey, verify utility sub-metering, audit service-charge budgets, and review every active tenancy agreement for statutory compliance.'
      },
      {
        step: 2,
        title: 'Tenant Administration & Rent Escrow',
        desc: 'We manage vetted tenant onboarding, lease renewals, automated rent and service-charge invoicing, prompt owner disbursements, and structured arrears follow-up.'
      },
      {
        step: 3,
        title: 'Preventive Maintenance & Owner Reporting',
        desc: 'Supervising contracted security, cleaning, HVAC, and lift maintenance teams, we keep properties compliant and deliver transparent monthly financial and operational statements.'
      }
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
    fullDesc: 'As accredited NEMA Lead Experts, Amor Valuers Limited conducts Environmental Impact Assessments (EIA), Environmental Audits (EA), Strategic Environmental Assessments (SEA), and ESG advisory frameworks across Kenya.',
    overviewParagraphs: [
      'Under the Environmental Management and Co-ordination Act (EMCA Cap 387), infrastructure, real estate, industrial, and water developments require statutory environmental clearance prior to and during operation.',
      'Our multidisciplinary team manages baseline ecological sampling, community stakeholder hearings, Environmental Management Plans (EMP), and direct regulatory submissions to keep your project compliant and on schedule.'
    ],
    iconName: 'Leaf',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Fast-track NEMA License Acquisition',
      'Risk Reduction in High-Capital Infrastructure',
      'Full ESG & Sustainability Alignment',
      'Community Engagement & Public Hearing Oversight'
    ],
    process: [
      {
        step: 1,
        title: 'Screening & NEMA Terms of Reference',
        desc: 'We screen the proposed development under EMCA Cap 387 schedules, map baseline environmental sensitivities, and submit formal scoping Terms of Reference to NEMA.'
      },
      {
        step: 2,
        title: 'Field Sampling & Public Participation',
        desc: 'Our lead experts carry out air, noise, soil, and water quality measurements alongside documented public consultations and stakeholder hearings with neighboring communities.'
      },
      {
        step: 3,
        title: 'EMP Design & NEMA License Issuance',
        desc: 'We compile a rigorous Environmental Management and Monitoring Plan (EMP) with practical mitigation controls and manage NEMA technical reviews through to final license approval.'
      }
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
    fullDesc: 'We partner with national government ministries, county authorities, concessionaires, and development finance institutions to design and implement Resettlement Action Plans (RAP) for highways, energy corridors, urban renewal, and irrigation schemes.',
    overviewParagraphs: [
      'Every RAP assignment harmonizes Kenyan constitutional and land laws with World Bank Safeguard Policies (OP 4.12) and IFC Performance Standard 5 to protect vulnerable households and project timelines.',
      'Our specialists deliver household socio-economic censuses, non-depreciated replacement cost asset valuations, livelihood restoration frameworks, and community Grievance Redress Mechanisms.'
    ],
    iconName: 'Users',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Compliance with IFC Performance Standard 5 & World Bank Safeguards',
      'Socio-Economic Household Baseline Surveys',
      'Fair, transparent land and structure replacement cost matrices',
      'Grievance Redress Mechanism (GRM) Architecture'
    ],
    process: [
      {
        step: 1,
        title: 'Corridor Census & Asset Enumeration',
        desc: 'We map the acquisition footprint, conduct socio-economic household surveys, and catalog affected land parcels, buildings, crops, and livelihoods for every Project Affected Person (PAP).'
      },
      {
        step: 2,
        title: 'Replacement Cost & Entitlement Matrix',
        desc: 'We calculate non-depreciated replacement values plus disturbance and transition allowances aligned with Kenyan law, IFC Performance Standard 5, and World Bank safeguards.'
      },
      {
        step: 3,
        title: 'Disclosure, GRM Setup & RAP Delivery',
        desc: 'Facilitating transparent community disclosure forums and establishing Grievance Redress Mechanisms (GRM), we finalize and submit the RAP dossier for ministry and lender clearance.'
      }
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
    fullDesc: 'Real estate acquisitions and collateralized lending in Kenya demand thorough documentary and physical verification before capital changes hands. Amor Valuers Limited conducts end-to-end due diligence across urban and rural land parcels.',
    overviewParagraphs: [
      'An online or registry search alone cannot detect physical boundary encroachments, unregistered leases, riparian buffers, or fraudulent double allocations.',
      'We combine Ministry of Lands and Survey of Kenya historical record audits with physical ground beacon checks and county rates verifications to give buyers, advocates, and banks total transaction certainty.'
    ],
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop',
    benefits: [
      'Fraud Elimination & Land Registry Cross-Check',
      'Ground Boundary Verification with Licensed Surveyors',
      'Identification of Hidden Mortgages, Caveats & Rates Arrears',
      'Comprehensive Risk Mitigation Audit Document'
    ],
    process: [
      {
        step: 1,
        title: 'Registry & Historical Chain Audit',
        desc: 'We inspect official land registry searches, historical green and white card entries, caveats, charges, and land rates or ground rent arrears at county and national land offices.'
      },
      {
        step: 2,
        title: 'Ground Boundary & Encroachment Survey',
        desc: 'Working with licensed land surveyors, we verify physical beacons against Registry Index Maps (RIM) and deed plans to uncover road reserves, utility wayleaves, or neighbor encroachments.'
      },
      {
        step: 3,
        title: 'Clearance Verdict & Advisory Report',
        desc: 'We consolidate registry extracts, spatial overlays, and statutory compliance findings into a definitive Due Diligence Advisory Report highlighting actionable risks before purchase or lending.'
      }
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
    fullDesc: 'We equip institutional investors, developers, private equity funds, and lenders with primary market research and quantitative financial modeling to validate large-scale real estate and infrastructure ventures.',
    overviewParagraphs: [
      'Covering affordable housing, commercial offices, retail hubs, logistics parks, and hospitality assets, our feasibility studies establish true local demand, achievable rental rates, and realistic absorption timelines.',
      'Through sensitivity testing across financing costs, construction inflation, and exit capitalization rates, we help sponsors structure resilient, bankable investments.'
    ],
    iconName: 'TrendingUp',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Demographic & Supply-Demand Forecasts', 'DCF Cash Flow & Yield Analysis', 'Capital Allocation Guidance', 'Exit Strategy Structuring'],
    process: [
      {
        step: 1,
        title: 'Primary Market & Demand Research',
        desc: 'Our analysts execute county-level field surveys covering demographic shifts, competing supply pipelines, rental yields, occupancy rates, and buyer affordability thresholds.'
      },
      {
        step: 2,
        title: 'DCF Modeling & Sensitivity Testing',
        desc: 'We build dynamic financial models evaluating debt-service coverage ratios, IRR, NPV, and break-even occupancy under construction cost, interest rate, and inflation stress tests.'
      },
      {
        step: 3,
        title: 'Bankable Investment Proposal',
        desc: 'We deliver a board- and lender-ready Feasibility Study outlining capital allocation, phasing milestones, optimal pricing, and structured exit pathways.'
      }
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
    fullDesc: 'Amor Valuers Limited designs and implements physical barcode, QR code, and RFID asset tagging systems paired with reconciled digital Fixed Asset Registers for corporate, healthcare, educational, NGO, and public institutions.',
    overviewParagraphs: [
      'Discrepancies between accounting ledgers and physical equipment expose organizations to external audit qualifications, asset shrinkage, and misstated depreciation schedules.',
      'By installing tamper-evident aluminum or polyester tags across every facility and linking each asset to custodian, location, condition, and valuation records, we establish lasting audit readiness.'
    ],
    iconName: 'QrCode',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Tamper-evident Barcode & QR code installation', 'Reconciliation with accounting ledgers', 'Loss prevention & theft deterrence', 'Seamless external audit compliance'],
    process: [
      {
        step: 1,
        title: 'Coding Schema & Tag Specification',
        desc: 'We design a structured organizational asset coding hierarchy by branch, department, and category, selecting durable anodized aluminum, destructible vinyl, or RFID tags suited to each environment.'
      },
      {
        step: 2,
        title: 'On-Site Physical Tagging & Scanning',
        desc: 'Our field teams systematically affix tamper-evident tags across equipment, furniture, and IT hardware while digitally capturing serial numbers, physical condition, and room custodians.'
      },
      {
        step: 3,
        title: 'Ledger Reconciliation & Register Export',
        desc: 'We reconcile captured assets against accounting books to flag unrecorded or missing items and deliver a clean, searchable Fixed Asset Register ready for external auditors.'
      }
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
    fullDesc: 'As empanelled valuers for leading Kenyan commercial banks, mortgage finance houses, and SACCOs, Amor Valuers Limited prepares objective collateral valuations tailored for residential, commercial, and equity-release lending.',
    overviewParagraphs: [
      'Each mortgage valuation report clearly determines Open Market Value (OMV), Forced Sale Value (FSV), and Insurance Reinstatement Value while flagging any structural defects, tenancy risks, or title conditions affecting lender security.',
      'With regional offices in Nairobi, Kisumu, Eldoret, and Mombasa, our express inspection teams meet tight credit-committee turnarounds nationwide.'
    ],
    iconName: 'Home',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Empanelled with leading Kenyan financial institutions', 'Express 48-hour turnarounds', 'Rigorous Forced Sale Value (FSV) calculations', 'Digital PDF dispatch directly to bank loan officers'],
    process: [
      {
        step: 1,
        title: 'Lender Instruction & Legal Check',
        desc: 'Upon receiving bank or SACCO instructions, we verify title ownership, lease tenure, statutory approvals, and official land search status before mobilizing field inspectors.'
      },
      {
        step: 2,
        title: 'Express Inspection & Sales Audit',
        desc: 'Our field valuers complete rapid photographic, structural, and neighborhood market audits within 24 to 48 hours, cross-checking verified comparable sales in the immediate locality.'
      },
      {
        step: 3,
        title: 'OMV/FSV Sign-Off & Direct Dispatch',
        desc: 'Applying Central Bank of Kenya lending thresholds, we compute Open Market Value and Forced Sale Value, seal the report, and dispatch secure copies directly to credit officers.'
      }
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
    fullDesc: 'We assess the true Reinstatement Cost of buildings, specialized installations, plant, and machinery so property owners and corporate risk managers secure accurate insurance cover without Average Clause exposure or inflated premiums.',
    overviewParagraphs: [
      'Unlike market value, insurance valuation reflects the full cost to rebuild or replace an asset new—factoring current Joint Building Council (JBC) material and labor rates, site clearance, demolition, and professional fees.',
      'Our certified Insurance Valuation Certificates are recognized by Kenya’s major insurance underwriters and brokers across commercial, hospital, hospitality, and manufacturing portfolios.'
    ],
    iconName: 'ShieldAlert',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Prevents Average Clause penalties during claims', 'Optimizes premium payments', 'Considers current material & labor costs', 'Approved by leading insurance underwriters'],
    process: [
      {
        step: 1,
        title: 'Volumetric & Plant Specification Audit',
        desc: 'We conduct detailed on-site building measurements, structural material assessments, MEP installation checks, and machinery inventories across insured premises.'
      },
      {
        step: 2,
        title: 'Reinstatement Cost Modeling',
        desc: 'Using current Joint Building Council (JBC) construction rates, import parity equipment costs, demolition allowances, and statutory professional fees, we calculate true rebuild value.'
      },
      {
        step: 3,
        title: 'Underwriter Certificate & Premium Fit',
        desc: 'We issue a sealed Insurance Valuation Certificate organized by asset class so your broker and underwriter eliminate Average Clause penalties while optimizing annual premiums.'
      }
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
    fullDesc: 'We protect landowners, businesses, and institutional property holders affected by compulsory land acquisition by the National Land Commission (NLC), Kenya National Highways Authority (KeNHA), KETRACO, or county governments.',
    overviewParagraphs: [
      'Grounded in Article 40 of the Constitution of Kenya and the Land Act, our independent valuations ensure full and just compensation covering land, permanent structures, unexhausted improvements, crops, and trees.',
      'We further compute statutory 15% disturbance allowances, relocation expenses, and loss of business income or goodwill, and provide expert witness defense at NLC hearings and the Environment and Land Court.'
    ],
    iconName: 'Scale',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Constitutional protections under Article 40', 'Disturbance allowance calculation (15% statutory addition)', 'Loss of business goodwill and relocation cost inclusion', 'Expert witness representation at the Environment and Land Court (ELC)'],
    process: [
      {
        step: 1,
        title: 'Gazette Notice & Corridor Verification',
        desc: 'We review National Land Commission (NLC) or acquiring-authority gazette notices, trace affected parcel coordinates, and verify total acquired versus severed acreage under Article 40.'
      },
      {
        step: 2,
        title: 'Asset, Improvement & Loss Audit',
        desc: 'Our valuers inspect land, buildings, crops, business interruption impacts, relocation expenses, and the statutory 15% disturbance allowance to establish a complete compensation claim.'
      },
      {
        step: 3,
        title: 'NLC Inquiry & Tribunal Defense',
        desc: 'We compile a court-defensible compensation claim report and represent landowners as expert witnesses during NLC valuation inquiries and Land Acquisition Tribunal or ELC proceedings.'
      }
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
    fullDesc: 'Amor Valuers Limited delivers high-integrity real estate agency and corporate brokerage services for prime commercial office suites, industrial warehouses, residential developments, and strategic land parcels across Kenya.',
    overviewParagraphs: [
      'Unlike speculative brokers, every listing and acquisition mandate we undertake is anchored in real valuation evidence and rigorous title verification so buyers and sellers transact at fair, transparent market terms.',
      'Operating in full compliance with the Estate Agents Act Cap 533, we handle buyer/tenant vetting, structured negotiations, and seamless coordination with conveyancing advocates through to closing.'
    ],
    iconName: 'Key',
    image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=1200&auto=format&fit=crop',
    benefits: ['Rigorous buyer/seller vetting', 'Market-reflective pricing grounded in valuation data', 'Comprehensive marketing outreach', 'Full legal document management'],
    process: [
      {
        step: 1,
        title: 'Valuation-Backed Pricing & Positioning',
        desc: 'We benchmark asking sale or lease rates against live market comparables, verify title readiness, and package verified property dossiers for serious institutional and private counterparties.'
      },
      {
        step: 2,
        title: 'Targeted Outreach & Counterparty Vetting',
        desc: 'We market listings across corporate, institutional, and high-net-worth buyer networks while pre-qualifying prospective purchasers or commercial tenants before scheduling private viewings.'
      },
      {
        step: 3,
        title: 'Negotiation & Conveyancing Closure',
        desc: 'We structure transparent letters of offer, negotiate commercial terms in line with Cap 533 guidelines, and coordinate closely with conveyancing advocates to complete transfer or lease execution.'
      }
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
