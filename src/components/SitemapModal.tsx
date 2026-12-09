import React, { useState } from 'react';
import { X, Check, Copy } from 'lucide-react';
import { PageRoute } from '../types';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const xmlSitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://amorvaluers.co.ke/</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/about</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/services</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/industries</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/why-us</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/team</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://amorvaluers.co.ke/contact</loc>
    <lastmod>2026-07-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(xmlSitemapContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-200 my-auto">
        <div className="bg-[#054457] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#C68B0A]">
          <h3 className="text-base font-heading font-normal">XML Sitemap Index</h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-200 hover:text-white rounded-md"
            aria-label="Close sitemap"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-4">
          <p className="text-xs text-slate-600">
            XML Sitemap structure for Amor Valuers Limited search engine indexing.
          </p>

          <div className="relative bg-slate-900 text-slate-200 p-4 rounded-md text-xs font-mono overflow-x-auto">
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 px-3 py-1 bg-[#054457] hover:bg-[#043645] text-white rounded-md font-medium text-[11px] inline-flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-[#C68B0A]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied' : 'Copy XML'}</span>
            </button>
            <pre>{xmlSitemapContent}</pre>
          </div>
        </div>

        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#054457] hover:bg-[#043645] text-white font-medium text-xs rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
