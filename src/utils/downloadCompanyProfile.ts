import jsPDF from 'jspdf';
import { COMPANY_DETAILS, CORE_SERVICES, CLIENT_INSTITUTIONS } from '../data/companyData';

export const downloadCompanyProfile = () => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = margin;

  const checkAddPage = (neededSpace: number) => {
    if (y + neededSpace > pageHeight - margin - 15) {
      doc.addPage();
      y = margin + 10;
      addPageHeaderFooter();
    }
  };

  const addPageHeaderFooter = () => {
    const pageCount = (doc as any).internal.getNumberOfPages();
    
    // Top header bar on secondary pages
    if (pageCount > 1) {
      doc.setFillColor(8, 50, 56); // #083238
      doc.rect(0, 0, pageWidth, 8, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(201, 162, 39); // #C9A227
      doc.text('AMOR VALUERS LIMITED — CORPORATE PROFILE & SERVICES BROCHURE', margin, 5.5);
    }

    // Bottom footer bar on all pages
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('VRB Reg. Cap 532 | ISK Certified | NEMA Accredited Lead Experts', margin, pageHeight - 7);
    
    doc.text(`Page ${pageCount}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
  };

  // --- PAGE 1: COVER & EXECUTIVE SUMMARY ---

  // Header Banner Background
  doc.setFillColor(8, 50, 56); // #083238
  doc.rect(0, 0, pageWidth, 45, 'F');

  // Gold accent bar
  doc.setFillColor(201, 162, 39); // #C9A227
  doc.rect(0, 45, pageWidth, 3, 'F');

  // Company Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text('AMOR VALUERS LIMITED', margin, 18);

  // Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(201, 162, 39);
  doc.text('VALUATION, REAL ESTATE ADVISORY & ENVIRONMENTAL CONSULTANCY', margin, 26);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(203, 213, 225);
  doc.text('VRB License: Cap 532  |  ISK Institutional Member  |  NEMA Accredited Lead Firm', margin, 33);
  doc.text('Headquarters: Crescent Business Centre, Parklands, Nairobi, Kenya', margin, 38);

  y = 58;

  // Executive Overview Box
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, contentWidth, 38, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(8, 50, 56);
  doc.text('EXECUTIVE OVERVIEW', margin + 5, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  const overviewText = doc.splitTextToSize(
    'Amor Valuers Limited is a premier corporate property valuation, asset appraisal, land economy, and environmental consultancy firm incorporated in the Republic of Kenya. We deliver rigorous, legally defensible, and audited valuation reports compliant with the Valuers Act Cap 532, ISK Valuation Standards, and International Valuation Standards (IVS). Our reports are recognized across Kenya by top commercial banks, judicial courts, government ministries, and corporate institutions.',
    contentWidth - 10
  );
  doc.text(overviewText, margin + 5, y + 15);

  y += 46;

  // Key Corporate Credentials (Grid)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(8, 50, 56);
  doc.text('STATUTORY REGISTRATIONS & ACCREDITATIONS', margin, y);
  y += 5;

  const credentials = [
    { label: 'Valuers Registration Board (VRB):', val: 'Registered under Valuers Act Cap 532 (Reg. No. 532)' },
    { label: 'Institution of Surveyors of Kenya (ISK):', val: 'Full Corporate Member — Valuation & Building Surveying' },
    { label: 'NEMA Accreditation:', val: 'Lead Firm of Experts — Environmental Impact Assessment & Audits' },
    { label: 'Physical Regional Presence:', val: '4 Regional Hubs: Nairobi (HQ), Kisumu, Eldoret, and Mombasa' },
    { label: 'Legal & Court Panel Standing:', val: 'Expert Witness Panel — Environment & Land Court (ELC)' }
  ];

  credentials.forEach((item) => {
    checkAddPage(10);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 7, 'F');
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(11, 92, 102);
    doc.text(item.label, margin + 3, y + 4.8);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    doc.text(item.val, margin + 65, y + 4.8);
    y += 8;
  });

  y += 4;

  // CORE SERVICES PORTFOLIO
  checkAddPage(15);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(8, 50, 56);
  doc.text('CORE SERVICES PORTFOLIO', margin, y);
  
  doc.setDrawColor(201, 162, 39);
  doc.setLineWidth(0.5);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);
  y += 8;

  CORE_SERVICES.forEach((service, index) => {
    checkAddPage(22);
    
    // Service title pill
    doc.setFillColor(11, 92, 102);
    doc.rect(margin, y, contentWidth, 6, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`${index + 1}. ${service.title.toUpperCase()}`, margin + 3, y + 4.2);

    y += 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(51, 65, 85);
    const serviceDesc = doc.splitTextToSize(service.fullDesc || service.shortDesc || '', contentWidth - 4);
    doc.text(serviceDesc, margin + 2, y);
    y += serviceDesc.length * 3.8 + 2;

    // Benefits / Key Scope
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.5);
    doc.setTextColor(71, 85, 105);
    const benefitsList = service.benefits || service.industriesServed || [];
    const featuresLine = `Key Scope & Benefits: ${benefitsList.join(' • ')}`;
    const splitFeatures = doc.splitTextToSize(featuresLine, contentWidth - 4);
    doc.text(splitFeatures, margin + 2, y);
    y += splitFeatures.length * 3.5 + 4;
  });

  // PAGE 2: CLIENTELE, REGIONAL OFFICES & CONTACT DETAILS
  checkAddPage(40);

  // Panel Banks & Client Institutions
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(8, 50, 56);
  doc.text('PANEL BANKING & CLIENT INSTITUTIONS', margin, y);
  
  doc.setDrawColor(201, 162, 39);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);
  y += 8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(51, 65, 85);
  doc.text('Amor Valuers Limited is on the official approved panel of leading financial institutions, government bodies, and insurance firms in Kenya:', margin, y);
  y += 6;

  const clientsChunked: string[][] = [];
  const clientNames = CLIENT_INSTITUTIONS.map(c => (typeof c === 'string' ? c : (c as any).name || String(c)));
  for (let i = 0; i < clientNames.length; i += 3) {
    clientsChunked.push(clientNames.slice(i, i + 3));
  }

  clientsChunked.forEach((row) => {
    checkAddPage(8);
    row.forEach((client, idx) => {
      doc.setFillColor(248, 250, 252);
      doc.setDrawColor(226, 232, 240);
      doc.roundedRect(margin + idx * (contentWidth / 3 + 1), y, contentWidth / 3 - 2, 7, 1, 1, 'FD');
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(8, 50, 56);
      doc.text(client, margin + idx * (contentWidth / 3 + 1) + 2, y + 4.8);
    });
    y += 9;
  });

  y += 6;

  // Regional Office Locations
  checkAddPage(30);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(8, 50, 56);
  doc.text('REGIONAL OFFICE NETWORK', margin, y);
  
  doc.setDrawColor(201, 162, 39);
  doc.line(margin, y + 2, pageWidth - margin, y + 2);
  y += 8;

  COMPANY_DETAILS.offices.forEach((office) => {
    checkAddPage(18);
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(margin, y, contentWidth, 14, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(8, 50, 56);
    doc.text(`${office.city.toUpperCase()} OFFICE ${office.isHeadquarters ? '(HEADQUARTERS)' : ''}`, margin + 4, y + 5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(51, 65, 85);
    doc.text(`Location: ${office.building}, ${office.address}`, margin + 4, y + 9.5);
    doc.text(`Contact: ${office.phone1} | Email: ${office.email}`, margin + 110, y + 9.5);

    y += 17;
  });

  // Direct Contact & Inquiry Box
  checkAddPage(35);
  doc.setFillColor(8, 50, 56);
  doc.roundedRect(margin, y, contentWidth, 28, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(201, 162, 39);
  doc.text('OFFICIAL CONTACT & VALUATION INQUIRIES', margin + 6, y + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text(`Direct Hotline / WhatsApp: ${COMPANY_DETAILS.phone1}  /  ${COMPANY_DETAILS.phone2}`, margin + 6, y + 13);
  doc.text(`Official Email Address: ${COMPANY_DETAILS.email}`, margin + 6, y + 18);
  doc.text(`Website Portal: www.amorvaluers.co.ke`, margin + 6, y + 23);

  addPageHeaderFooter();

  // Save PDF
  doc.save('Amor_Valuers_Limited_Company_Profile.pdf');
};
