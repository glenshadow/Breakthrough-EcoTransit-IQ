import React from 'react';

interface BreakthroughLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  onClick?: () => void;
}

export const BreakthroughLogo: React.FC<BreakthroughLogoProps> = ({
  className = '',
  size = 'md',
  showSubtitle = true,
  onClick
}) => {
  const logoHeights = {
    sm: 'h-6 sm:h-7',
    md: 'h-8 sm:h-9',
    lg: 'h-10 sm:h-11'
  };

  return (
    <div
      onClick={onClick}
      title={onClick ? 'Go to homepage' : undefined}
      className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 ${
        onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''
      } ${className}`}
    >
      <div className="flex items-center gap-2.5 flex-wrap">
        <img
          src="/breakthrough-logo.svg"
          alt="Breakthrough"
          className={`${logoHeights[size]} w-auto object-contain shrink-0`}
        />
        <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wider whitespace-nowrap">
          EcoTransit™ IQ
        </span>
      </div>
      {showSubtitle && (
        <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
          Transportation Energy Management & Decarbonization Platform
        </p>
      )}
    </div>
  );
};
