export type PageRoute = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'industries' 
  | 'why-us' 
  | 'team' 
  | 'contact' 
  | '404';

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Valuation' | 'Consultancy' | 'Management' | 'Environmental' | 'Advisory';
  shortDesc: string;
  fullDesc: string;
  overviewParagraphs?: string[];
  iconName: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; desc: string }[];
  industriesServed: string[];
  faqs: { question: string; answer: string }[];
  popular?: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
  keyServices: string[];
  caseHighlight: string;
  image: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: 'Government' | 'Infrastructure' | 'Banks' | 'Commercial' | 'Residential' | 'Agriculture' | 'Industrial' | 'Asset Valuation' | 'Environmental';
  clientSector: string;
  location: string;
  image: string;
  challenge: string;
  solution: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  year: string;
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  qualification: string;
  experienceYears: number;
  bio: string;
  expertise: string[];
  image: string;
  email: string;
  vrbLicense?: string;
  isLeadership?: boolean;
  education?: string[];
  memberships?: string[];
  assignmentsHandled?: string[];
  nationality?: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  address: string;
  building: string;
  phone1: string;
  phone2: string;
  email: string;
  isHeadquarters?: boolean;
  mapEmbedUrl: string;
  manager: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string[];
  readTime: string;
  date: string;
  author: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatar: string;
  rating: number;
  sector: string;
}

export interface ValuationFormInput {
  fullName: string;
  email: string;
  phone: string;
  propertyType: string;
  location: string;
  purpose: string;
  estimatedSize: string;
  officeBranch: string;
  message: string;
}
