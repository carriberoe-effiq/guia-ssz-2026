import React from 'react';
import { PROCESSIONS_2025 } from '../data';
import { Screen, Procession } from '../types';
import SponsorBanner from '../components/SponsorBanner';
import { CofradiaPlaceholderIllustration } from '../components/BrandIllustrations';

interface HorariosScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectProcession: (id: string) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const HorariosScreen: React.FC<HorariosScreenProps> = ({ onNavigate, onSelectProcession, onGoBack, onSelectSponsor }) => {
  const [selectedDay, setSelectedDay] = React.useState('Jueves Santo');
  
  const daysAvailable = Array.from(new Set(PROCESSIONS_2025.map(p => p.dayLabel))).filter(Boolean) as string[];
  const processions = PROCESSIONS_2025.filter(p => p.dayLabel === selectedDay);

  return (
    <div className="flex flex-col bg-background-dark min-h-screen">
      <header className="sticky top-0 z-50 bg-background-dark/90 backdrop-blur-md border-b border-slate-800 pt-12 pb-4 px-6 shadow-sm">
        <div className="flex items-center justify-between mb-2">
           <div className="flex items-center gap-2">
             <button onClick={onGoBack} className="p-1 -ml-1 text-slate-400 hover:text-white">
               <span className="material-icons-round">arrow_back</span>
             </button>
             <p className="text-primary font-bold uppercase tracking-wide text-[10px]">{selectedDay}</p>
           </div>
        </div>
        
        <div className="mb-4 overflow-x-auto no-scrollbar flex gap-2">
          {daysAvailable.map(day => (
            <button 
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap transition-all ${selectedDay === day ? 'bg-primary text-white' : 'bg-slate-800 text-slate-400'}`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-end">
          <h1 className="text-2xl font-extrabold text-white leading-tight">Horarios</h1>
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        <SponsorBanner section={Screen.Horarios} onSelectSponsor={onSelectSponsor} />
        
        <div className="space-y-4">
          {processions.map((proc) => (
            <article 
              key={proc.id} 
              onClick={() => onSelectProcession(proc.id)}
              className="rounded-xl border shadow-sm p-4 transition-all active:scale-[0.98] cursor-pointer bg-card-dark border-slate-800"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                  {proc.period}
                </span>
                <span className="text-xl font-bold tabular-nums text-primary">
                  {proc.time}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-white/5 p-1 overflow-hidden border border-white/10 flex items-center justify-center">
                  {proc.logo ? (
                    <img 
                      alt={proc.name} 
                      className="max-w-full max-h-full object-contain" 
                      src={proc.logo} 
                      onError={(e) => { 
                        const target = e.currentTarget;
                        if (!target.dataset.fallback) {
                          target.dataset.fallback = 'true';
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = '<div class="w-full h-full flex items-center justify-center"><svg viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full"><path d="M450 150C450 150 700 200 700 450C700 750 450 850 450 850C450 850 200 750 200 450C200 200 450 150 450 150Z" stroke="#D4AF37" stroke-width="8" fill="#1A202E" /><path d="M450 300V700M300 500H600" stroke="#D4AF37" stroke-width="4" opacity="0.4" /></svg></div>';
                          }
                        }
                      }}
                    />
                  ) : (
                    <CofradiaPlaceholderIllustration className="w-full h-full" />
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-sm font-bold text-white leading-tight mb-1">{proc.name}</h2>
                  <div className="flex items-center text-slate-400 text-[10px] font-medium">
                    <span className="material-icons-outlined text-xs mr-1">place</span>
                    {proc.location}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 space-y-3">
                <p className="text-[10px] text-slate-400 leading-relaxed italic line-clamp-2">{proc.description}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onNavigate(Screen.Mapa); }}
                    className="flex-1 py-2 bg-primary/20 hover:bg-primary/30 text-primary text-[10px] font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="material-icons text-xs">map</span>
                    RECORRIDO
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorariosScreen;