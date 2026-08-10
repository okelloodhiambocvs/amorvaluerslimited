import React, { useEffect } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';

interface SEOHeadProps {
  title: string;
  description?: string;
  canonicalUrl?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({ title, description, canonicalUrl }) => {
  const fullTitle = `${title} | Amor Valuers Limited`;
  const defaultDesc = description || "Amor Valuers Limited is a premier corporate property valuation, asset tagging, GIS mapping, NEMA environmental, and real estate consultancy firm in Kenya.";
  const url = canonicalUrl || "https://amorvaluers.co.ke";

  useEffect(() => {
    document.title = fullTitle;
    
    // Update or create meta tags
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    updateMeta('description', defaultDesc);
    updateMeta('og:title', fullTitle, true);
    updateMeta('og:description', defaultDesc, true);
    updateMeta('og:url', url, true);
    updateMeta('og:type', 'website', true);
    updateMeta('og:site_name', 'Amor Valuers Limited', true);
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', defaultDesc);

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Inject JSON-LD Schema
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": "Amor Valuers Limited",
      "image": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
      "@id": "https://amorvaluers.co.ke",
      "url": "https://amorvaluers.co.ke",
      "telephone": COMPANY_DETAILS.phone1,
      "email": COMPANY_DETAILS.email,
      "priceRange": "$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": COMPANY_DETAILS.offices[0].address,
        "addressLocality": COMPANY_DETAILS.offices[0].city,
        "addressRegion": "Nairobi County",
        "addressCountry": "KE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -1.286389,
        "longitude": 36.817223
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "17:00"
      },
      "sameAs": [
        "https://www.linkedin.com/company/amor-valuers-limited"
      ],
      "areaServed": "Kenya",
      "knowsAbout": [
        "Property Valuation",
        "Asset Valuation & Tagging",
        "NEMA Environmental Impact Assessment",
        "Resettlement Action Plans",
        "GIS & Drone Spatial Mapping",
        "Estate Management"
      ]
    };

    let scriptTag = document.querySelector('#seo-schema-jsonld') as HTMLScriptElement;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'seo-schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(schemaData);
  }, [fullTitle, defaultDesc, url]);

  return null;
};

