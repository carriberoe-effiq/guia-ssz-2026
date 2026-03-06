
import React, { useState, useEffect } from 'react';
import { Screen, Procession, KeyPoint } from '../types';
import { PROCESSIONS_2025 } from '../data';
import SponsorBanner from '../components/SponsorBanner';

interface MapaScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectProcession: (id: string) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const MapaScreen: React.FC<MapaScreenProps> = ({ onNavigate, onSelectProcession, onGoBack, onSelectSponsor }) => {
  const uniqueDays = Array.from(new Set(PROCESSIONS_2025.map(p => p.dayLabel))).filter(Boolean) as string[];
  const [selectedDayLabel, setSelectedDayLabel] = useState(uniqueDays[0] || 'Jueves Santo');
  
  const dayProcessions = PROCESSIONS_2025.filter(p => p.dayLabel === selectedDayLabel);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRouteVisible, setIsRouteVisible] = useState(true);

  // Reset indices and maintain visibility open when changing day or procession
  useEffect(() => {
    setIsRouteVisible(true);
  }, [selectedDayLabel, currentIndex]);

  // Blindaje de índice: Aseguramos que el índice esté siempre dentro de los límites
  const safeIndex = dayProcessions.length > 0 ? Math.max(0, Math.min(currentIndex, dayProcessions.length - 1)) : 0;
  const current = dayProcessions[safeIndex];

  // Construir allPoints para la procesión actual
  const rawPoints: KeyPoint[] = [];
  if (current) {
    if (current.keyPointTitle && current.mapOpenUrl) rawPoints.push({ label: current.keyPointTitle, mapOpenUrl: current.mapOpenUrl });
    if (current.keyPoints) rawPoints.push(...current.keyPoints);
  }
  const allPoints = rawPoints.filter((v, i, a) => a.findIndex(t => t.mapOpenUrl === v.mapOpenUrl) === i);

  return (
    <div className="relative h-screen flex flex-col bg-background-dark overflow-hidden font-display pl-4">
      {/* Selector de día y header superior */}
      <div className="absolute top-0 left-0 w-full z-40 px-4 pt-12">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={onGoBack} 
            className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-all ml-2"
            aria-label="Volver"
          >
            <span className="material-icons-round">arrow_back</span>
          </button>
          <div className="flex-1 bg-primary shadow-lg rounded-xl p-4 text-center border border-blue-500/30">
            <h1 className="text-white font-bold text-lg mb-0.5">Mapa de Recorridos</h1>
          </div>
        </div>
        
        <div className="bg-surface-dark/95 backdrop-blur-md border border-slate-700 rounded-xl shadow-lg p-2 flex overflow-x-auto no-scrollbar gap-2">
          {uniqueDays.map(day => (
            <button 
              key={day}
              onClick={() => {
                setSelectedDayLabel(day);
                setCurrentIndex(0);
              }}
              className={`px-3 py-2 rounded-lg text-[9px] font-bold whitespace-nowrap transition-all ${selectedDayLabel === day ? 'bg-slate-700 text-white' : 'bg-transparent text-slate-500'}`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Área del mapa (Iframe) */}
      <div className="flex-1 bg-[#101522] relative ml-[-1rem]">
         {current?.mapEmbedUrl ? (
           <iframe 
             src={current.mapEmbedUrl} 
             className="absolute inset-0 w-full h-full border-0" 
             allowFullScreen 
             loading="lazy" 
             title={`Mapa de ${current.name}`}
           ></iframe>
         ) : (
           <div className="absolute inset-0 flex items-center justify-center text-center px-10">
             <div>
               <span className="material-icons-round text-slate-700 text-5xl mb-4">map</span>
               <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">
                 {dayProcessions.length === 0 ? 'No hay procesiones este día' : 'Mapa no disponible'}
               </p>
             </div>
           </div>
         )}
      </div>

      {/* Panel inferior de acción */}
      <div className="bg-surface-dark border-t border-slate-700 rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] p-5 pb-24 absolute bottom-0 left-0 w-full max-w-md max-h-[75vh] overflow-y-auto no-scrollbar">
        <div className="w-full flex justify-center mb-4">
          <div className="w-12 h-1 bg-slate-600 rounded-full"></div>
        </div>
        
        <SponsorBanner section={Screen.Mapa} onSelectSponsor={onSelectSponsor} />

        {current ? (
          <div className="space-y-4">
            {/* Header compacto de la procesión */}
            <div className="flex items-center justify-between">
              <div className="flex-1 mr-4">
                <span className="text-primary text-[10px] font-bold uppercase tracking-widest">{current.dayLabel}</span>
                <h2 className="text-lg font-bold text-white leading-tight">{current.name}</h2>
              </div>
              <span className="text-primary font-bold text-lg shrink-0">{current.time}</span>
            </div>

            {/* Selector de procesión si hay varias el mismo día */}
            {dayProcessions.length > 1 && (
              <div className="flex items-center justify-between bg-white/5 p-2 rounded-lg">
                <button 
                  disabled={safeIndex === 0}
                  onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                  className="p-1 text-slate-400 disabled:opacity-20"
                >
                  <span className="material-icons-round">chevron_left</span>
                </button>
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                  Procesión {safeIndex + 1} de {dayProcessions.length}
                </span>
                <button 
                  disabled={safeIndex === dayProcessions.length - 1}
                  onClick={() => setCurrentIndex(prev => Math.min(dayProcessions.length - 1, prev + 1))}
                  className="p-1 text-slate-400 disabled:opacity-20"
                >
                  <span className="material-icons-round">chevron_right</span>
                </button>
              </div>
            )}
            
            {/* Bloque Puntos Clave */}
            {allPoints.length > 0 && (
              <div className="bg-background-dark rounded-xl p-4 border border-slate-800 space-y-3">
                 <span className="text-[9px] font-bold text-slate-500 uppercase block">Puntos clave</span>
                 <div className="space-y-3">
                   {allPoints.map((pt, idx) => (
                     <div key={idx} className="flex items-start gap-3">
                       <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <span className="material-icons-round text-sm">stars</span>
                       </div>
                       <div className="flex-1">
                         <p className="text-white text-xs font-bold leading-tight">{pt.label}</p>
                         <button 
                           onClick={() => window.open(pt.mapOpenUrl, "_blank", "noopener,noreferrer")}
                           className="text-[10px] text-primary flex items-center gap-1 mt-1 font-bold uppercase tracking-tighter"
                         >
                           <span className="material-icons-round text-xs">map</span>
                           Ver el mapa
                         </button>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            )}

            {/* Botón Principal de Localización fallback */}
            {allPoints.length === 0 && current.mapOpenUrl && (
              <div className="flex flex-col gap-2">
                <a 
                  href={current.mapOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 active:scale-95"
                >
                  <span className="material-icons-round">open_in_new</span>
                  LOCALIZAR PUNTO CLAVE
                </a>
              </div>
            )}

            {/* Sección Recorrido Desplegable */}
            {current.routeText && (
              <div className="border-t border-slate-800 pt-4">
                <button 
                  onClick={() => setIsRouteVisible(!isRouteVisible)}
                  className="w-full flex justify-between items-center py-2 px-1 text-slate-400 active:bg-white/5 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="material-icons-round text-sm">route</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{isRouteVisible ? 'Ocultar Recorrido' : 'Ver Recorrido'}</span>
                  </div>
                  <span className="material-icons-round text-sm transition-transform duration-300" style={{ transform: isRouteVisible ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    expand_more
                  </span>
                </button>
                {isRouteVisible && (
                   <div className="mt-2 bg-slate-900/50 p-4 rounded-xl border border-slate-800/50 animate-in fade-in slide-in-from-top-2 duration-300">
                     <p className="text-slate-300 text-[10px] leading-relaxed uppercase font-medium tracking-wide whitespace-pre-wrap break-words">
                        {current.routeText}
                     </p>
                   </div>
                )}
              </div>
            )}

            {/* Botón Secundario Ficha Completa */}
            <button 
              onClick={() => onSelectProcession(current.id)}
              className="w-full bg-white/5 hover:bg-white/10 text-slate-400 font-bold py-3 rounded-xl text-[10px] flex items-center justify-center gap-2 transition-all uppercase tracking-widest border border-white/5"
            >
              VER FICHA COMPLETA
            </button>
          </div>
        ) : (
          <div className="py-10 text-center">
            <p className="text-slate-500 text-xs uppercase font-bold tracking-widest">Selecciona un día para ver los recorridos</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapaScreen;
