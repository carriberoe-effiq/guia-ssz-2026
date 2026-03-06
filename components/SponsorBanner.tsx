import React from 'react';
import { Screen } from '../types';
import { SPONSORS, SPONSOR_BY_SECTION } from '../data';
import { SponsorPlaceholderIllustration } from './BrandIllustrations';

interface SponsorBannerProps {
  section: Screen;
  onSelectSponsor: (id: string) => void;
}

const SponsorBanner: React.FC<SponsorBannerProps> = ({ section, onSelectSponsor }) => {
  const sponsorId = SPONSOR_BY_SECTION[section];
  const sponsor = SPONSORS.find(s => s.id === sponsorId) || SPONSORS.find(s => s.id === 'effiq');

  if (!sponsor) return null;

  return (
    <div className="w-full mb-8 bg-card-dark border border-primary/20 rounded-2xl p-5 shadow-lg shadow-primary/5 animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-0.5 rounded">
          Patrocinador de esta sección
        </span>
        <button 
          onClick={() => onSelectSponsor(sponsor.id)}
          className="text-[9px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
        >
          Ver todos
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-white p-2 flex items-center justify-center overflow-hidden shrink-0 border border-white/10 shadow-sm">
          {sponsor.logo ? (
            <img 
              src={sponsor.logo} 
              alt={sponsor.name} 
              className="max-w-full max-h-full object-contain" 
              onError={(e) => { 
                const target = e.currentTarget;
                if (!target.dataset.fallback) {
                  target.dataset.fallback = 'true';
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    const placeholder = document.createElement('div');
                    placeholder.className = "w-full h-full bg-slate-100 flex items-center justify-center";
                    placeholder.innerHTML = '<span class="material-icons-round text-slate-300">business</span>';
                    parent.appendChild(placeholder);
                  }
                }
              }}
            />
          ) : (
            <SponsorPlaceholderIllustration className="w-full h-full" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-bold text-base tracking-tight truncate mb-1">
            {sponsor.name}
          </h4>
          <p className="text-slate-400 text-xs line-clamp-1 mb-2">
            {sponsor.description}
          </p>
          <button
            onClick={() => onSelectSponsor(sponsor.id)}
            className="inline-flex items-center gap-2 text-primary font-extrabold text-[10px] uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-lg active:scale-95 transition-all"
          >
            VER FICHA <span className="material-icons-round text-xs">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SponsorBanner;