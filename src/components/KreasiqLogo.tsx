import React from 'react';

const LOGO_SRC = `${import.meta.env.BASE_URL}LOGO.png`;

interface KreasiqLogoProps {
  variant?: 'full' | 'icon';
  theme?: 'light' | 'dark';
  className?: string;
  height?: number;
  showText?: boolean;
}

export const KreasiqLogo: React.FC<KreasiqLogoProps> = ({
  variant = 'full',
  theme = 'light',
  className = '',
  height = 36,
  showText = true,
}) => {
  const isDark = theme === 'dark';

  if (variant === 'icon' || !showText) {
    if (isDark) {
      return (
        <div
          className={`inline-flex items-center justify-center bg-white rounded-lg p-1 shadow-sm ${className}`}
          style={{ height: `${height}px`, width: `${height}px` }}
        >
          <img
            src={LOGO_SRC}
            alt="Kreasiq"
            className="w-full h-full object-contain"
          />
        </div>
      );
    }
    return (
      <img
        src={LOGO_SRC}
        alt="Kreasiq"
        className={`object-contain ${className}`}
        style={{ height: `${height}px`, width: `${height}px` }}
      />
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {isDark ? (
        <div
          className="bg-white rounded-lg p-1.5 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105"
          style={{ height: `${height}px`, width: `${height}px` }}
        >
          <img
            src={LOGO_SRC}
            alt="Kreasiq Logo"
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div
          className="flex items-center justify-center transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_2px_6px_rgba(255,90,10,0.18)]"
          style={{ height: `${height}px`, width: `${height}px` }}
        >
          <img
            src={LOGO_SRC}
            alt="Kreasiq Logo"
            className="w-full h-full object-contain"
          />
        </div>
      )}

      <div className="flex flex-col leading-none text-left">
        <div
          className="font-extrabold tracking-tight flex items-baseline font-sans"
          style={{ fontSize: `${Math.round(height * 0.58)}px` }}
        >
          <span className={isDark ? 'text-white' : 'text-[#111318]'}>Kreasi</span>
          <span className="text-[#FF5A0A]">q</span>
        </div>
        <span
          className={`text-[9px] uppercase font-bold mt-0.5 tracking-[0.24em] ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          Studio
        </span>
      </div>
    </div>
  );
};

export default KreasiqLogo;
