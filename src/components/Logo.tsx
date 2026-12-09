import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-14 sm:h-16',
    md: 'h-16 sm:h-20',
    lg: 'h-20 sm:h-24',
    xl: 'h-24 sm:h-28',
  }[size];

  const isLight = variant === 'light';

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={
          isLight
            ? '/assets/aistudio/Amor_Valuers_Gold_Circle_Logo__1__81e08f1f.png'
            : '/assets/aistudio/Amor_Valuers_Teal_Gold_Emblem_8a6cffd3.png'
        }
        alt="Amor Valuers Limited — Precision. Value. Trust. Growth."
        className={`${sizeClasses} w-auto object-contain ${isLight ? '' : 'mix-blend-multiply'}`}
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
