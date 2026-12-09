import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { PageRoute } from '../types';
import { Logo } from './Logo';
import { sanitizeTextInput, sanitizeStrictSubmit, isValidEmail } from '../utils/sanitize';

interface FooterProps {
  onNavigate: (route: PageRoute, targetId?: string) => void;
  onOpenValuationModal: () => void;
  onOpenSitemap: () => void;
  onOpenLegalModal: (tab?: 'privacy' | 'terms') => void;
  onOpenFaq: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegalModal,
  onOpenFaq
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeStrictSubmit(newsletterEmail, 254);
    if (!isValidEmail(cleaned)) {
      setEmailError('Please enter a valid corporate email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#01465A] text-white pt-8 pb-12 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 space-y-6">
        {/* Top Row: Logo & Subscribe to Market Intelligence */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="text-left focus:outline-none block"
              aria-label="Amor Valuers Limited Home"
            >
              <Logo variant="light" size="lg" />
            </button>

            <p className="text-sm text-slate-200 leading-relaxed max-w-lg">
              Amor Valuers Limited is Kenya's registered property valuation, asset valuation, land economy, and environmental consultancy firm delivering legally defensible valuation reports nationwide.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3 lg:pt-2">
            <div>
              <h4 className="text-base font-heading font-bold uppercase tracking-wide text-white">
                MARKET INTELLIGENCE
              </h4>
              <p className="text-sm text-slate-200 mt-1">
                Quarterly valuation benchmarks, regulatory compliance updates, and land law insights.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xl">
              <input
                type="email"
                required
                maxLength={254}
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(sanitizeTextInput(e.target.value, 254))}
                placeholder="Enter corporate email address..."
                className="flex-1 px-3.5 py-2 bg-white rounded-md text-sm text-slate-900 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#C68B0A] hover:bg-[#a87508] text-white font-medium text-xs rounded-md inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            {emailError && (
              <p className="text-xs text-red-200 font-medium">{emailError}</p>
            )}

            {subscribed && (
              <p className="text-sm text-[#C68B0A] font-medium">
                Thank you for subscribing to Amor Valuers Insights.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-4 flex flex-col md:flex-row justify-between items-center text-sm text-slate-200 gap-4">
          <p>© {new Date().getFullYear()} Amor Valuers Limited. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6">
            <button
              onClick={() => onOpenLegalModal('privacy')}
              className="text-white hover:text-[#C68B0A] hover:underline font-medium transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenFaq}
              className="text-white hover:text-[#C68B0A] hover:underline font-medium transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => onOpenLegalModal('terms')}
              className="text-white hover:text-[#C68B0A] hover:underline font-medium transition-colors"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
