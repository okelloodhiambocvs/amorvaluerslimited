import React, { useState } from 'react';
import { X, FileCode, Check, Copy } from 'lucide-react';
import { PageRoute } from '../types';

interface SitemapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const SitemapModal: React.FC<SitemapModalProps> = ({ isOpen, onClose, onNavigate }) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden border border-slate-100 my-auto">
        <div className="bg-[#083238] text-white p-5 flex items-center justify-between border-b-2 border-[#C9A227]">
          <div className="flex items-center space-x-2">
            <FileCode className="w-5 h-5 text-[#C9A227]" />
            <h3 className="text-base font-heading font-normal">XML Sitemap Index (SEO)</h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-300 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[60vh] overflow-y-auto space-y-4">
          <p className="text-xs text-slate-600 font-sans">
            Below is the valid XML Sitemap structure generated for Amor Valuers Limited search engine indexing (Google, Bing, Yandex).
          </p>

          <div className="relative bg-slate-900 text-slate-200 p-4 rounded-xl text-xs font-mono overflow-x-auto border border-slate-800">
            <button
              onClick={handleCopy}
              className="absolute top-3 right-3 px-3 py-1.5 bg-[#0B5C66] hover:bg-[#084850] text-white rounded-lg font-mono font-medium text-[11px] flex items-center gap-1 border border-[#C9A227]/30"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
            </button>
            <pre>{xmlSitemapContent}</pre>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#083238] hover:bg-[#0B5C66] text-white font-mono font-medium text-xs rounded-xl transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
