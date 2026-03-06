import React, { useState, useEffect } from 'react';
import { Screen, APP_YEAR, Procession } from '../types';
import { PROCESSIONS_2025 } from '../data';
import SponsorBanner from '../components/SponsorBanner';

interface PlanScreenProps {
  onNavigate: (screen: Screen) => void;
  onPlanSaved?: () => void;
  onClearPlan?: () => void;
  onSelectDay?: (name: string, date: string) => void;
  onSelectZone?: (title: string, desc: string, img: string) => void;
  onGoBack?: () => void;
  onSelectSponsor: (id: string) => void;
  onSelectProcession?: (id: string) => void;
}

const STORAGE_KEY = `ssz_plan_selected_days`;

const AVAILABLE_DAYS = [
  'Sábado de Pasión', 'Domingo de Ramos', 'Lunes Santo', 
  'Martes Santo', 'Miércoles Santo', 'Jueves Santo', 
  'Viernes Santo', 'Sábado Santo', 'Domingo de Resurrección'
];

const PlanScreen: React.FC<PlanScreenProps> = ({ 
  onNavigate, 
  onPlanSaved, 
  onClearPlan, 
  onSelectDay, 
  onSelectZone, 
  onGoBack, 
  onSelectSponsor,
  onSelectProcession 
}) => {
  const [step, setStep] = useState(0); 
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const days = JSON.parse(saved);
        if (Array.isArray(days)) {
          setSelectedDays(days);
          if (days.length > 0) setStep(1);
        }
      } catch (e) {
        console.error("Error loading saved plan days", e);
      }
    }
  }, []);

  const handleFinishWizard = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedDays));
    setStep(1);
    if (onPlanSaved) onPlanSaved();
  };

  const handleClear = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSelectedDays([]);
    setStep(0);
    if (onClearPlan) onClearPlan();
  };

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleLocalize = (proc: Procession) => {
    const anyProc = proc as any;
    const targetUrl = anyProc.mapOpenUrl || anyProc.keyPointMapUrl || anyProc.mapUrl;
    
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else {
      const query = anyProc.keyPointTitle || anyProc.keyPointPlace || proc.startPlace || proc.location || proc.name;
      const searchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query + ", Zamora, España")}`;
      window.open(searchUrl, "_blank", "noopener,noreferrer");
    }
  };

  const sortedSelectedDays = AVAILABLE_DAYS.filter(day => selectedDays.includes(day));

  if (step === 0) {
    return (
      <div className="flex flex-col min-h-screen bg-background-dark">
        <header className="pt-12 pb-4 px-6 flex items-center gap-4 sticky top-0 bg-background-dark/95 backdrop-blur-md border-b border-slate-800 z-10">
          <button onClick={() => onGoBack ? onGoBack() : onNavigate(Screen.Inicio)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 active:bg-slate-800 text-white">
            <span className="material-icons-round">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold text-white uppercase tracking-tight">Planificador</h1>
        </header>

        <main className="p-6 flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
          <SponsorBanner section={Screen.Plan} onSelectSponsor={onSelectSponsor} />
          <div className="space-y-8">
            <div className="text-center mb-10">
              <span className="text-primary font-bold text-[10px] uppercase tracking-[0.2em] mb-2 block">Personaliza tu estancia</span>
              <h2 className="text-2xl font-bold text-white">¿Qué días estarás en Zamora?</h2>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap justify-center gap-2">
                {AVAILABLE_DAYS.map(day => (
                  <button 
                    key={day}
                    onClick={() => toggleDay(day)}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                      selectedDays.includes(day) 
                        ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20' 
                        : 'bg-surface-dark border-slate-800 text-slate-500'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={selectedDays.length === 0}
              onClick={handleFinishWizard}
              className="w-full mt-10 bg-primary disabled:opacity-30 disabled:grayscale text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all uppercase tracking-widest text-sm"
            >
              GENERAR MI PLAN
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="pt-12 pb-4 px-6 flex items-center justify-between z-10 sticky top-0 bg-background-dark/95 backdrop-blur-md border-b border-slate-800">
        <button onClick={() => onGoBack ? onGoBack() : onNavigate(Screen.Inicio)} className="p-2 -ml-2 rounded-full hover:bg-slate-800 text-white">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-white uppercase tracking-tight">Tu Plan de Estancia</h1>
        <button onClick={() => setStep(0)} className="p-2 -mr-2 rounded-full hover:bg-slate-800 text-white">
          <span className="material-icons-round">edit</span>
        </button>
      </header>

      <main className="flex-1 pb-24 px-6 pt-6 max-w-sm mx-auto w-full">
        <SponsorBanner section={Screen.Plan} onSelectSponsor={onSelectSponsor} />
        
        <div className="space-y-10">
          {sortedSelectedDays.map((dayName) => {
            const dailyProcessions = PROCESSIONS_2025.filter(p => p.dayLabel === dayName);
            return (
              <section key={dayName} className="space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-icons-round">event</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">{dayName}</h3>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Agenda personalizada</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {dailyProcessions.length > 0 ? (
                    dailyProcessions.map((proc) => (
                      <div 
                        key={proc.id} 
                        className="bg-surface-dark border border-slate-800 rounded-xl p-4 space-y-3"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-primary font-bold text-sm tabular-nums mr-2">{proc.time} h</span>
                            <h4 className="text-white font-bold text-sm inline">{proc.name}</h4>
                            <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                              <span className="material-icons-round text-[10px]">place</span>
                              {proc.startPlace || proc.location}
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button 
                            onClick={() => onSelectProcession && onSelectProcession(proc.id)}
                            className="flex-1 py-2 bg-white/5 border border-white/10 rounded-lg text-slate-300 text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-all"
                          >
                            Ver detalles
                          </button>
                          <button 
                            onClick={() => handleLocalize(proc)}
                            className="flex-1 py-2 bg-primary/10 border border-primary/20 rounded-lg text-primary text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-all flex items-center justify-center gap-1"
                          >
                            <span className="material-icons-round text-xs">location_on</span>
                            Localizar
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center">
                      <p className="text-slate-500 text-xs italic">No hay procesiones programadas para este día.</p>
                    </div>
                  )}

                  <div className="bg-primary/5 border border-primary/10 p-3 rounded-lg flex gap-3">
                    <span className="material-icons-round text-primary text-sm mt-0.5">lightbulb</span>
                    <p className="text-[10px] text-slate-400 leading-relaxed italic">
                      Llega con antelación al punto clave para encontrar buen sitio.
                    </p>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-12 pb-10 border-t border-white/5 pt-8 text-center">
          <button 
            onClick={handleClear}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-slate-500 text-xs font-bold uppercase tracking-widest active:scale-95 transition-all hover:bg-white/10"
          >
            <span className="material-icons-round text-sm">refresh</span>
            Reiniciar Planificador
          </button>
        </div>
      </main>
    </div>
  );
};

export default PlanScreen;