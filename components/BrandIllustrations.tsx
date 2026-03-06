import React from 'react';

const OLD_GOLD = "#D4AF37";
const DARK_BG = "#101522";
const LIGHT_ACCENT = "#1A202E";

const SVGFilter = () => (
  <defs>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      <feColorMatrix type="matrix" values="0 0 0 0 0.8 0 0 0 0 0.7 0 0 0 0 0.3 0 0 0 0.1 0" />
      <feComposite operator="in" in2="SourceGraphic" />
    </filter>
  </defs>
);

export const HeroCatedralIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 1200 675" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="1200" height="675" fill={DARK_BG} />
    <SVGFilter />
    <circle cx="600" cy="300" r="250" fill={OLD_GOLD} fillOpacity="0.03" filter="url(#grain)" />
    <path d="M450 675V500C450 417.157 517.157 350 600 350C682.843 350 750 417.157 750 500V675" stroke={OLD_GOLD} strokeWidth="2" />
    <path d="M540 350V250C540 222.386 566.863 200 600 200C633.137 200 660 222.386 660 250V350" stroke={OLD_GOLD} strokeWidth="2" />
    <path d="M600 200V80M580 120H620" stroke={OLD_GOLD} strokeWidth="3" strokeLinecap="round" />
    <rect x="0" y="0" width="1200" height="675" fill="url(#grain)" opacity="0.2" style={{ pointerEvents: 'none' }} />
  </svg>
);

export const PlanificarIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <path d="M100 600H800" stroke={OLD_GOLD} strokeWidth="4" />
    <path d="M200 600C200 500 350 500 350 600" stroke={OLD_GOLD} strokeWidth="3" />
    <path d="M550 600C550 500 700 500 700 600" stroke={OLD_GOLD} strokeWidth="3" />
    <circle cx="450" cy="300" r="150" fill={OLD_GOLD} fillOpacity="0.05" />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const VerHoyIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <path d="M450 150L200 850H700L450 150Z" fill={LIGHT_ACCENT} stroke={OLD_GOLD} strokeWidth="3" />
    <circle cx="420" cy="700" r="10" fill={OLD_GOLD} />
    <circle cx="480" cy="700" r="10" fill={OLD_GOLD} />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const AgendaIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <ellipse cx="450" cy="450" rx="250" ry="80" stroke={OLD_GOLD} strokeWidth="4" />
    <path d="M200 450V650C200 730 700 730 700 650V450" stroke={OLD_GOLD} strokeWidth="4" />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const MapaIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <path d="M200 200L400 300L700 200L650 600L300 700Z" stroke={OLD_GOLD} strokeWidth="2" strokeDasharray="10 10" opacity="0.3" />
    <circle cx="450" cy="450" r="30" fill={OLD_GOLD} />
    <path d="M450 450L450 300" stroke={OLD_GOLD} strokeWidth="4" strokeLinecap="round" />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const ImprescindiblesIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <rect x="425" y="300" width="50" height="500" fill={LIGHT_ACCENT} stroke={OLD_GOLD} strokeWidth="2" />
    <path d="M450 150C450 150 400 230 400 280C400 330 450 350 450 350C450 350 500 330 500 280C500 230 450 150 450 150Z" fill={OLD_GOLD} />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const ConsejosIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <circle cx="450" cy="450" r="300" stroke={OLD_GOLD} strokeWidth="4" />
    <path d="M450 250V550M450 650V660" stroke={OLD_GOLD} strokeWidth="15" strokeLinecap="round" />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const CofradiaPlaceholderIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={DARK_BG} />
    <SVGFilter />
    <path d="M450 150C450 150 700 200 700 450C700 750 450 850 450 850C450 850 200 750 200 450C200 200 450 150 450 150Z" stroke={OLD_GOLD} strokeWidth="8" fill={LIGHT_ACCENT} />
    <path d="M450 300V700M300 500H600" stroke={OLD_GOLD} strokeWidth="4" opacity="0.4" />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);

export const SponsorPlaceholderIllustration: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect width="900" height="900" fill={LIGHT_ACCENT} />
    <rect x="50" y="50" width="800" height="800" rx="40" stroke={OLD_GOLD} strokeWidth="1" opacity="0.3" />
    <SVGFilter />
    <rect width="900" height="900" fill="url(#grain)" opacity="0.1" />
  </svg>
);
