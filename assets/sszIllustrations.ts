
const svgToDataUri = (svg: string) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());

export const ILLUSTRATIONS = {
  hero: svgToDataUri(`
    <svg width="200" height="200" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 90H90" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
      <path d="M25 90V65C25 50 35 40 50 40C65 40 75 50 75 65V90" stroke="#D4AF37" stroke-width="2.5"/>
      <path d="M42 40V25C42 20 45 18 50 18C55 18 58 20 58 25V40" stroke="#D4AF37" stroke-width="2"/>
      <path d="M50 18V5" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="62" r="10" stroke="#D4AF37" stroke-width="1" opacity="0.4"/>
    </svg>
  `),
  planificar: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 60H90" stroke="#D4AF37" stroke-width="3"/>
      <path d="M20 60C20 45 35 45 35 60M42 60C42 45 57 45 57 60M65 60C65 45 80 45 80 60" stroke="#D4AF37" stroke-width="2"/>
      <path d="M15 70H85M20 80H80" stroke="#D4AF37" stroke-width="1" opacity="0.3"/>
    </svg>
  `),
  verHoy: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 5L20 90H80L50 5Z" stroke="#D4AF37" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="45" cy="70" r="1.5" fill="#D4AF37"/>
      <circle cx="55" cy="70" r="1.5" fill="#D4AF37"/>
      <path d="M30 90C30 90 40 85 50 85C60 85 70 90 70 90" stroke="#D4AF37" stroke-width="2" opacity="0.6"/>
    </svg>
  `),
  mapa: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10V90M25 35H75" stroke="#D4AF37" stroke-width="4" stroke-linecap="round"/>
      <rect x="47" y="10" width="6" height="4" fill="#D4AF37" opacity="0.5"/>
      <rect x="47" y="86" width="6" height="4" fill="#D4AF37" opacity="0.5"/>
    </svg>
  `),
  agenda: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="35" rx="35" ry="10" stroke="#D4AF37" stroke-width="2"/>
      <path d="M15 35V65C15 75 85 75 85 65V35" stroke="#D4AF37" stroke-width="2"/>
      <path d="M30 15L45 30M70 15L55 30" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `),
  imprescindibles: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="44" y="35" width="12" height="60" rx="1" stroke="#D4AF37" stroke-width="2"/>
      <path d="M50 8C50 8 45 18 45 24C45 30 50 33 50 33C50 33 55 30 55 24C55 18 50 8 50 8Z" fill="#D4AF37"/>
      <path d="M44 45H56" stroke="#D4AF37" stroke-width="1" opacity="0.3"/>
    </svg>
  `),
  consejos: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 50C35 40 65 40 65 50L58 80H42L35 50Z" stroke="#D4AF37" stroke-width="2"/>
      <path d="M50 10V40M38 15L45 40M62 15L55 40" stroke="#D4AF37" stroke-width="1.5"/>
      <path d="M40 30Q50 15 60 30" stroke="#D4AF37" stroke-width="1" opacity="0.4"/>
    </svg>
  `),
  cofradiaPlaceholder: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 10C50 10 80 15 80 45C80 75 50 90 50 90C50 90 20 75 20 45C20 15 50 10 50 10Z" stroke="#D4AF37" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 25V75M35 50H65" stroke="#D4AF37" stroke-width="1.5" opacity="0.4"/>
    </svg>
  `),
  silencio: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M35 70C35 60 45 55 50 55C55 55 65 60 65 70V85H35V70Z" stroke="#D4AF37" stroke-width="2"/>
      <rect x="48" y="25" width="4" height="40" rx="2" fill="#D4AF37"/>
      <circle cx="50" cy="15" r="5" stroke="#D4AF37" stroke-width="2"/>
    </svg>
  `),
  procesion: svgToDataUri(`
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 90L25 40L40 90" stroke="#D4AF37" stroke-width="2" stroke-linejoin="round"/>
      <path d="M40 90L55 40L70 90" stroke="#D4AF37" stroke-width="2" stroke-linejoin="round"/>
      <path d="M70 90L85 40L100 90" stroke="#D4AF37" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="25" cy="30" r="5" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="55" cy="30" r="5" stroke="#D4AF37" stroke-width="2"/>
      <circle cx="85" cy="30" r="5" stroke="#D4AF37" stroke-width="2"/>
    </svg>
  `)
};
