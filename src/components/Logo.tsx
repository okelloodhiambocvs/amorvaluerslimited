import React from 'react';
import logoImg from '../assets/images/amor_valuers_logo_1785146263771.jpg';

interface LogoProps {
  variant?: 'light' | 'dark'; // 'light' means light text for dark background, 'dark' means dark text for light background
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  useImageOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  showTagline = true,
  className = '',
  useImageOnly = false,
}) => {
  const sizeClasses = {
    sm: { img: 'h-8 sm:h-9', title: 'text-sm sm:text-base', tagline: 'text-[9px]' },
    md: { img: 'h-10 sm:h-11', title: 'text-base sm:text-lg', tagline: 'text-[10px]' },
    lg: { img: 'h-14 sm:h-16', title: 'text-2xl', tagline: 'text-xs' },
    xl: { img: 'h-20 sm:h-24', title: 'text-3xl', tagline: 'text-sm' },
  }[size];

  const isDarkBg = variant === 'light';

  return (
    <div className={`inline-flex items-center space-x-3 select-none ${className}`}>
      {/* Crisp Circular Logo Badge containing the official logo image */}
      <div className={`${sizeClasses.img} aspect-square rounded-full bg-white p-0.5 shadow-md border border-[#C9A227]/40 flex items-center justify-center shrink-0 overflow-hidden`}>
        <img
          src={logoImg}
          alt="Amor Valuers Limited Logo"
          className="w-full h-full object-contain rounded-full"
          referrerPolicy="no-referrer"
        />
      </div>

      {!useImageOnly && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center space-x-1.5 leading-none">
            <span className={`font-heading font-normal tracking-tight ${sizeClasses.title} ${isDarkBg ? 'text-white' : 'text-[#0B5C66]'}`}>
              AMOR VALUERS
            </span>
          </div>
          <div className="flex items-center space-x-2 mt-0.5">
            <span className={`font-mono font-medium uppercase tracking-wider text-[11px] ${isDarkBg ? 'text-[#C9A227]' : 'text-[#0B5C66]'}`}>
              LIMITED
            </span>
            {showTagline && (
              <>
                <span className="w-1 h-1 rounded-full bg-[#C9A227]" />
                <span className={`font-mono font-medium tracking-tight ${sizeClasses.tagline} text-[#C9A227] hidden sm:inline`}>
                  Precision. Value. Trust. Growth.
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
