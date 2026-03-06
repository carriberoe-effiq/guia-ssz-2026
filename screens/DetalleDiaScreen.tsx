
import React from 'react';
import { Screen } from '../types';
// Correcting the import to use existing data
import { PROCESSIONS_2025 } from '../data';

interface DetalleDiaScreenProps {
  dayInfo: { name: string, date: string } | null;
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
  onSelectProcession: (id: string) => void;
}

const DetalleDiaScreen: React.FC<DetalleDiaScreenProps> = ({ dayInfo, onNavigate, onGoBack, onSelectProcession }) => {
  if (!dayInfo) return null;

  // Filter the processions for the specific day selected by the user
  const dailyProcessions = PROCESSIONS_2025.filter(p => p.dayLabel === dayInfo.name);

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="pt-12 pb-4 px-6 sticky top-0 bg-background-dark/95 backdrop-blur-md border-b border-slate-800 z-10 flex items-center justify-between">
        <button onClick={onGoBack} className="p-2 -ml-2 rounded-full bg-white/5 text-white active:scale-90 transition-all">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <div className="text-center">
           <h1 className="text-lg font-bold text-white leading-tight">{dayInfo.name}</h1>
           <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{dayInfo.date}</p>
        </div>
        <div className="w-8"></div> {/* Spacer for alignment */}
      </header>

      <main className="p-6 pb-24 space-y-8">
        <div className="p-5 bg-card-dark border border-slate-800 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold text-white mb-3">Resumen de la Jornada</h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            Este día concentra algunos de los momentos más emblemáticos de la Semana Santa. Recomendamos especial atención a las salidas de la tarde.
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => onNavigate(Screen.Mapa)}
              className="flex-1 py-3 bg-primary text-white text-[10px] font-bold rounded-xl flex items-center justify-center gap-2 uppercase tracking-widest shadow-lg shadow-primary/20"
            >
              <span className="material-icons-round text-sm">map</span>
              Abrir mapa del día
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em]">Agenda de Procesiones</h3>
          {dailyProcessions.map((proc) => (
            <div 
              key={proc.id} 
              onClick={() => onSelectProcession(proc.id)}
              className="p-4 bg-surface-dark border border-slate-800 rounded-xl flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className="text-primary font-bold text-sm tabular-nums">{proc.time}</span>
                <div>
                  <h4 className="text-white font-bold text-sm leading-tight">{proc.name}</h4>
                  <p className="text-[10px] text-slate-500">{proc.location}</p>
                </div>
              </div>
              <span className="material-icons-round text-slate-700">chevron_right</span>
            </div>
          ))}
          {dailyProcessions.length === 0 && (
            <p className="text-slate-500 text-xs italic text-center py-4">No hay procesiones programadas para este día.</p>
          )}
        </div>

        <button 
          onClick={onGoBack}
          className="w-full py-4 border border-white/5 bg-white/5 text-slate-400 text-xs font-bold rounded-xl uppercase tracking-widest active:scale-95 transition-all"
        >
          Volver al plan
        </button>
      </main>
    </div>
  );
};

export default DetalleDiaScreen;
