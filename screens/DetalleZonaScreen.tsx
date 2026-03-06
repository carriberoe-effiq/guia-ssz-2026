
import React from 'react';
import { Screen } from '../types';

interface DetalleZonaScreenProps {
  zoneInfo: { title: string, desc: string, img: string } | null;
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
}

const DetalleZonaScreen: React.FC<DetalleZonaScreenProps> = ({ zoneInfo, onNavigate, onGoBack }) => {
  if (!zoneInfo) return null;

  const consejos = [
    "Llegue al menos 45 minutos antes del paso previsto.",
    "Zona de alta aglomeración; mantenga sus pertenencias seguras.",
    "El silencio es total en este tramo del recorrido.",
    "Punto ideal para fotografía sin flash."
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <div className="relative h-[40vh] w-full overflow-hidden shrink-0">
        <img alt={zoneInfo.title} className="absolute inset-0 w-full h-full object-cover" src={zoneInfo.img} />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-black/30"></div>
        <button 
          onClick={onGoBack} 
          className="absolute top-12 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-all"
        >
          <span className="material-icons-round">arrow_back</span>
        </button>
      </div>

      <main className="p-6 pb-24 space-y-8">
        <div>
          <span className="inline-block px-3 py-1 mb-2 text-[10px] font-bold tracking-widest uppercase bg-holy-purple text-white rounded">Zona Recomendada</span>
          <h1 className="text-3xl font-bold text-white mb-2">{zoneInfo.title}</h1>
          <p className="text-slate-400 text-sm leading-relaxed">{zoneInfo.desc}</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Consejos para esta zona</h3>
          <div className="space-y-3">
            {consejos.map((c, i) => (
              <div key={i} className="flex gap-3 p-4 bg-surface-dark border border-slate-800 rounded-xl">
                <span className="material-icons-round text-primary text-lg">lightbulb</span>
                <p className="text-slate-300 text-sm leading-relaxed">{c}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={() => onNavigate(Screen.Mapa)}
            className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-icons-round">map</span>
            VER EN MAPA
          </button>
          <button 
            onClick={onGoBack}
            className="w-full py-4 bg-white/5 border border-white/10 text-slate-400 text-xs font-bold rounded-xl uppercase tracking-widest active:scale-95 transition-all"
          >
            Volver
          </button>
        </div>
      </main>
    </div>
  );
};

export default DetalleZonaScreen;
