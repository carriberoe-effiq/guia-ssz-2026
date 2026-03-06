
import React, { useState } from 'react';
import { AGENDA, PROCESSIONS_2025, normalize } from '../data';
import { Screen, KeyPoint } from '../types';
import SponsorBanner from '../components/SponsorBanner';

interface AgendaScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectProcession: (id: string) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const AgendaScreen: React.FC<AgendaScreenProps> = ({ onNavigate, onSelectProcession, onGoBack, onSelectSponsor }) => {
  const uniqueDays = Array.from(new Set(AGENDA.map(item => item.dayLabel))).filter(Boolean) as string[];
  const [selectedDay, setSelectedDay] = useState(uniqueDays[0] || '');
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

  const filteredItems = AGENDA.filter(item => item.dayLabel === selectedDay);

  const togglePoints = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedKeys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="pt-12 pb-2 px-4 bg-background-dark/95 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
             <button onClick={onGoBack} className="p-2 -ml-2 rounded-full text-slate-400 hover:text-white">
               <span className="material-icons-round">arrow_back</span>
             </button>
             <div>
               <h1 className="text-xl font-bold tracking-tight text-white">Agenda</h1>
             </div>
          </div>
        </div>
      </header>

      <div className="py-4 border-b border-slate-800">
        <div className="flex overflow-x-auto gap-3 px-4 no-scrollbar">
          {uniqueDays.map((day) => (
            <button 
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-full text-[10px] font-bold whitespace-nowrap transition-all ${selectedDay === day ? 'bg-primary text-white' : 'bg-surface-dark text-slate-500'}`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-1 p-4 pb-24 space-y-6">
        <SponsorBanner section={Screen.Agenda} onSelectSponsor={onSelectSponsor} />
        
        <section className="space-y-4">
          <div className="pl-4 space-y-6 border-l-2 border-slate-800 ml-2">
            {filteredItems.map((item) => {
              const proc = PROCESSIONS_2025.find(p => p.id === item.id || normalize(p.name) === normalize(item.title));
              const rawPoints: KeyPoint[] = [];
              if (proc) {
                if (proc.keyPointTitle && proc.mapOpenUrl) rawPoints.push({ label: proc.keyPointTitle, mapOpenUrl: proc.mapOpenUrl });
                if (proc.keyPoints) rawPoints.push(...proc.keyPoints);
              }
              const allPoints = rawPoints.filter((v, i, a) => a.findIndex(t => t.mapOpenUrl === v.mapOpenUrl) === i);
              const isExpanded = !!expandedKeys[item.id];

              return (
                <div key={item.id} className="relative pl-6">
                  <div className="absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 border-background-dark bg-primary"></div>
                  <div className="bg-card-dark rounded-xl p-4 border border-slate-800 shadow-sm transition-all cursor-pointer" onClick={() => onSelectProcession(item.id)}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-primary font-bold text-base">{item.time}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 leading-tight">{item.title}</h3>
                    <div className="flex items-center text-slate-500 text-[10px] mb-3">
                      <span className="material-icons-round text-xs mr-1">location_on</span>
                      {item.location}
                    </div>
                    
                    {allPoints.length > 0 && (
                      <div className="mb-3">
                        <button 
                          onClick={(e) => togglePoints(item.id, e)}
                          className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase tracking-widest py-1"
                        >
                          <span className="material-icons-round text-xs">{isExpanded ? 'expand_less' : 'expand_more'}</span>
                          Puntos clave ({allPoints.length})
                        </button>
                        {isExpanded && (
                          <div className="mt-2 space-y-2 pl-2 border-l border-slate-700">
                            {allPoints.map((pt, idx) => (
                              <div key={idx} className="flex flex-col gap-1">
                                <p className="text-[10px] text-slate-300 font-bold leading-tight">{pt.label}</p>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); window.open(pt.mapOpenUrl, "_blank", "noopener,noreferrer"); }}
                                  className="text-[9px] text-primary flex items-center gap-1 hover:underline"
                                >
                                  <span className="material-icons-round text-[10px]">map</span>
                                  Ver el mapa
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <button className="w-full py-2 rounded-lg bg-primary/10 text-primary text-[10px] font-bold uppercase">VER DETALLES</button>
                  </div>
                </div>
              );
            })}
            {filteredItems.length === 0 && (
              <p className="text-slate-600 text-xs italic text-center py-10">No hay actos registrados para este día.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default AgendaScreen;
