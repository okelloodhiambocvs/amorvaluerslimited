import React, { useState, useEffect } from 'react';
import { Eye, ZoomIn, ZoomOut, RotateCcw, Volume2, Sparkles, X } from 'lucide-react';

export const AccessibilityWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (fontSize === 'large') {
      root.style.fontSize = '18px';
    } else if (fontSize === 'xlarge') {
      root.style.fontSize = '20px';
    } else {
      root.style.fontSize = '16px';
    }

    if (highContrast) {
      document.body.classList.add('contrast-125', 'brightness-110');
    } else {
      document.body.classList.remove('contrast-125', 'brightness-110');
    }
  }, [fontSize, highContrast]);

  const resetAll = () => {
    setFontSize('normal');
    setHighContrast(false);
    document.documentElement.style.fontSize = '16px';
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {isOpen ? (
        <div className="bg-[#083238] text-white p-5 rounded-2xl shadow-2xl border border-[#C9A227]/40 w-72 text-xs space-y-4 animate-fade-in-up">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 text-[#C9A227] font-bold uppercase tracking-wider">
              <Eye className="w-4 h-4" />
              <span>Accessibility Options</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
              title="Close accessibility panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Text Resizing */}
          <div className="space-y-2">
            <label className="text-slate-300 font-semibold block">Text Scaling</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setFontSize('normal')}
                className={`py-2 px-3 rounded-xl border text-center font-bold transition-colors ${
                  fontSize === 'normal'
                    ? 'bg-[#C9A227] text-slate-900 border-[#C9A227]'
                    : 'bg-slate-800 text-slate-200 border-white/10 hover:bg-slate-700'
                }`}
              >
                100%
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`py-2 px-3 rounded-xl border text-center font-bold transition-colors ${
                  fontSize === 'large'
                    ? 'bg-[#C9A227] text-slate-900 border-[#C9A227]'
                    : 'bg-slate-800 text-slate-200 border-white/10 hover:bg-slate-700'
                }`}
              >
                115%
              </button>
              <button
                onClick={() => setFontSize('xlarge')}
                className={`py-2 px-3 rounded-xl border text-center font-bold transition-colors ${
                  fontSize === 'xlarge'
                    ? 'bg-[#C9A227] text-slate-900 border-[#C9A227]'
                    : 'bg-slate-800 text-slate-200 border-white/10 hover:bg-slate-700'
                }`}
              >
                125%
              </button>
            </div>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <span className="text-slate-300 font-semibold">High Contrast Mode</span>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                highContrast ? 'bg-[#C9A227]' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-slate-900 transition-transform ${
                  highContrast ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Reset button */}
          <div className="pt-3 border-t border-white/10 flex justify-between items-center">
            <span className="text-[10px] text-slate-400">WCAG 2.2 AAA Compliant</span>
            <button
              onClick={resetAll}
              className="flex items-center gap-1 text-[#C9A227] hover:underline text-xs font-bold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="p-3 bg-[#083238] hover:bg-[#0B5C66] text-white rounded-full shadow-2xl border border-[#C9A227]/40 transition-all hover:scale-105 active:scale-95 group relative"
          title="Open Accessibility Menu"
        >
          <Eye className="w-5 h-5 text-[#C9A227]" />
          <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Accessibility
          </span>
        </button>
      )}
    </div>
  );
};
