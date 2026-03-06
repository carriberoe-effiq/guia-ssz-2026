import React from 'react';
import { Screen, APP_YEAR } from '../types';
import { SPONSORS, PROJECT_SPONSOR_IDS } from '../data';
import { 
  HeroCatedralIllustration, 
  PlanificarIllustration, 
  VerHoyIllustration, 
  MapaIllustration, 
  AgendaIllustration, 
  ImprescindiblesIllustration, 
  ConsejosIllustration 
} from '../components/BrandIllustrations';

interface InicioScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectSponsor: (id: string) => void;
  hasSavedPlan?: boolean;
  onClearPlan?: () => void;
}

const InicioScreen: React.FC<InicioScreenProps> = ({ onNavigate, onSelectSponsor, hasSavedPlan, onClearPlan }) => {
  const projectSponsors = PROJECT_SPONSOR_IDS.map(id => SPONSORS.find(s => s.id === id)).filter((s): s is typeof SPONSORS[0] => !!s);

  return (
    <div className="flex flex-col">
      <div className="relative h-[40vh] w-full overflow-hidden shrink-0 bg-background-dark flex items-center justify-center">
        <HeroCatedralIllustration className="w-full h-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-background-dark"></div>
        <div className="absolute bottom-0 left-0 w-full p-6 pb-8 text-center sm:text-left">
          <span className="inline-block px-3 py-1 mb-3 text-[10px] font-bold tracking-wider uppercase bg-holy-gold text-background-dark rounded-full">
            Semana Santa {APP_YEAR}
          </span>
          <h1 className="text-4xl font-bold text-white leading-tight mb-2 drop-shadow-lg">
            Guía Semana Santa<br/>Zamora
          </h1>
          <p className="text-white/80 text-lg font-medium max-w-[80%] mx-auto sm:mx-0">
            Tradición, silencio y pasión.
          </p>
        </div>
      </div>



      <div className="px-4 py-6 space-y-4">
        {hasSavedPlan && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <span className="material-icons-round text-lg">star</span>
              </div>
              <span className="text-white font-bold text-sm">Tienes un plan guardado</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => onNavigate(Screen.Plan)}
                className="flex-1 bg-primary py-2 rounded-lg text-white text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-all"
              >
                Ver mi plan
              </button>
              <button 
                onClick={onClearPlan}
                className="flex-1 bg-white/5 border border-white/10 py-2 rounded-lg text-slate-400 text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-all"
              >
                Crear uno nuevo
              </button>
            </div>
          </div>
        )}

        <button 
          onClick={() => onNavigate(Screen.Plan)}
          className="w-full group relative overflow-hidden bg-holy-purple rounded-xl p-1 shadow-lg active:scale-[0.98] transition-all"
        >
          <div className="relative flex items-center justify-between bg-holy-purple dark:bg-[#572b85] rounded-lg px-6 py-5 border border-white/10 overflow-hidden">
            <PlanificarIllustration className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 pointer-events-none" />
            <div className="flex flex-col items-start text-left relative z-10">
              <span className="text-white font-bold text-xl tracking-wide uppercase">Planificar Estancia</span>
              <span className="text-white/70 text-xs font-bold uppercase tracking-tight mt-1">Para visitantes que vienen de fuera</span>
              <span className="text-white/40 text-[10px] mt-0.5">Alojamientos, rutas y gastronomía</span>
            </div>
            <span className="material-icons-round text-white text-3xl relative z-10">arrow_forward</span>
          </div>
        </button>

        <div className="grid grid-cols-2 gap-4">
          <ActionCard 
            icon="calendar_today" 
            label="VER HOY" 
            sublabel="Horarios y salidas" 
            onClick={() => onNavigate(Screen.Horarios)} 
            illustration={<VerHoyIllustration className="absolute inset-0 w-full h-full object-contain opacity-5 scale-150 pointer-events-none" />}
          />
          <ActionCard 
            icon="map" 
            label="MAPA DE RECORRIDOS" 
            sublabel="Planos estáticos" 
            onClick={() => onNavigate(Screen.Mapa)} 
            illustration={<MapaIllustration className="absolute inset-0 w-full h-full object-contain opacity-5 scale-150 pointer-events-none" />}
          />
          <ActionCard 
            icon="format_list_bulleted" 
            label="AGENDA COMPLETA" 
            sublabel="Programa completo" 
            onClick={() => onNavigate(Screen.Agenda)} 
            illustration={<AgendaIllustration className="absolute inset-0 w-full h-full object-contain opacity-5 scale-150 pointer-events-none" />}
          />
          <ActionCard 
            icon="star" 
            label="IMPRESCINDIBLES" 
            sublabel="Lo mejor de Zamora" 
            onClick={() => onNavigate(Screen.Imprescindibles)} 
            illustration={<ImprescindiblesIllustration className="absolute inset-0 w-full h-full object-contain opacity-5 scale-150 pointer-events-none" />}
          />
        </div>

        <button 
          onClick={() => onNavigate(Screen.Consejos)}
          className="w-full flex items-center justify-between p-5 bg-card-dark rounded-xl border border-white/5 shadow-md active:scale-[0.98] transition-all group relative overflow-hidden"
        >
          <ConsejosIllustration className="absolute right-0 top-0 h-full w-24 opacity-5 pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-icons-round text-xl">info</span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-white font-bold text-lg uppercase">Consejos / Info Útil</span>
              <span className="text-white/40 text-xs">Accesibilidad, aparcamiento y seguridad</span>
            </div>
          </div>
          <span className="material-icons-round text-white/30 relative z-10">chevron_right</span>
        </button>

        <section className="mt-8 pt-8 border-t border-white/5">
          <div className="text-center mb-6">
            <h3 className="text-white font-bold text-lg uppercase tracking-tight">Patrocinan este proyecto</h3>
            <p className="text-slate-500 text-xs">Conoce a las empresas colaboradoras</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {projectSponsors.map((sponsor) => (
              <button
                key={sponsor.id}
                onClick={() => onSelectSponsor(sponsor.id)}
                className="flex flex-col items-center bg-card-dark border border-slate-800 rounded-xl p-3 active:bg-primary/20 transition-all group"
              >
                <div className="w-10 h-10 bg-white rounded-lg p-1 flex items-center justify-center overflow-hidden mb-2 shadow-sm border border-white/10 group-hover:scale-105 transition-transform">
                  <img src={sponsor.logo} alt={sponsor.name} className="max-w-full max-h-full object-contain" />
                </div>
                <span className="text-white/70 text-[9px] font-bold text-center uppercase tracking-tighter truncate w-full">
                  {sponsor.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        <footer className="mt-8 text-center pb-8 opacity-40">
           <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-px w-12 bg-white"></div>
            <span className="material-icons-round text-sm">handshake</span>
            <div className="h-px w-12 bg-white"></div>
          </div>
          <p className="text-white/40 text-xs font-medium leading-relaxed">
            Guía realizada con el apoyo de<br/>empresas colaboradoras
          </p>
        </footer>
      </div>
    </div>
  );
};

const ActionCard: React.FC<{ icon: string; label: string; sublabel: string; onClick: () => void; illustration: React.ReactNode }> = ({ icon, label, sublabel, onClick, illustration }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center justify-center p-5 bg-card-dark rounded-xl border border-white/5 shadow-md active:bg-primary/20 active:scale-[0.98] transition-all group h-full relative overflow-hidden"
  >
    {illustration}
    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-3 group-hover:bg-primary/30 transition-colors text-primary relative z-10">
      <span className="material-icons-round text-2xl">{icon}</span>
    </div>
    <span className="text-white font-bold text-sm text-center leading-tight uppercase relative z-10">{label}</span>
    <span className="text-white/40 text-[10px] mt-1 text-center relative z-10">{sublabel}</span>
  </button>
);

export default InicioScreen;