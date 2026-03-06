
import React, { useState } from 'react';
import { Screen } from '../types';
import SponsorBanner from '../components/SponsorBanner';

interface ConsejosScreenProps {
  onNavigate: (screen: Screen) => void;
  onSelectTip: (id: number) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const ConsejosScreen: React.FC<ConsejosScreenProps> = ({ onNavigate, onSelectTip, onGoBack, onSelectSponsor }) => {
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);

  const tips = [
    { id: 0, title: 'Vestimenta y Clima', icon: 'checkroom', color: 'text-blue-400', bg: 'bg-blue-900/10', desc: 'Las noches en Zamora son frías. Se recomienda llevar ropa de abrigo térmica y calzado cómodo.' },
    { id: 1, title: 'Respeto y Silencio', icon: 'volume_off', color: 'text-purple-400', bg: 'bg-purple-900/10', desc: 'El silencio es esencial. Por favor, mantén el móvil en silencio durante el paso de las cofradías.' },
    { id: 2, title: 'Puntos de Seguridad', icon: 'health_and_safety', color: 'text-emerald-400', bg: 'bg-emerald-900/10', desc: 'Localización de salidas de emergencia, puestos de Cruz Roja y puntos de encuentro.' },
    { id: 3, title: 'Aseos y Servicios', icon: 'wc', color: 'text-amber-400', bg: 'bg-amber-900/10', desc: 'Mapa de aseos públicos, farmacias de guardia y fuentes de agua potable.' },
    { id: 4, title: 'Transporte y Accesos', icon: 'directions_bus', color: 'text-slate-400', bg: 'bg-slate-800/10', desc: 'Cortes de tráfico previstos, zonas de aparcamiento disuasorio y horarios de autobuses.' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background-dark relative">
      <header className="pt-12 pb-2 px-6 sticky top-0 z-40 bg-background-dark/95 backdrop-blur-md border-b border-slate-800">
        <button onClick={onGoBack} className="w-8 h-8 flex items-center justify-center rounded-full active:bg-slate-800 text-slate-400 mb-4">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="text-3xl font-bold tracking-tight text-white">Consejos Útiles</h1>
        <p className="mt-2 text-sm text-slate-500">Guía práctica para vivir la Semana Santa con seguridad y respeto.</p>
      </header>

      <main className="flex-1 p-5 pb-10 space-y-4 overflow-y-auto no-scrollbar">
        <SponsorBanner section={Screen.Consejos} onSelectSponsor={onSelectSponsor} />
        
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-5 px-5">
          <button 
            onClick={() => setShowEmergencyModal(true)}
            className="flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2.5 rounded-full whitespace-nowrap border border-red-500/20 active:scale-95 transition-all"
          >
            <span className="material-icons-round text-lg">local_police</span>
            <span className="text-xs font-bold uppercase">Emergencias 112</span>
          </button>
          <button onClick={() => onNavigate(Screen.Mapa)} className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2.5 rounded-full whitespace-nowrap border border-primary/20 active:scale-95 transition-all">
            <span className="material-icons-round text-lg">map</span>
            <span className="text-xs font-bold uppercase">Ver Mapa</span>
          </button>
        </div>

        <div className="space-y-3">
          {tips.map((tip) => (
            <div 
              key={tip.id} 
              onClick={() => onSelectTip(tip.id)}
              className="bg-card-dark p-5 rounded-xl shadow-sm border border-slate-800 active:border-primary/50 cursor-pointer transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full ${tip.bg} flex items-center justify-center shrink-0 ${tip.color}`}>
                  <span className="material-icons-round text-2xl">{tip.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-lg text-white">{tip.title}</h3>
                    <span className="material-icons-round text-slate-700 group-hover:text-primary transition-colors">chevron_right</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <p className="text-[10px] text-center text-slate-600 italic uppercase font-bold tracking-widest">
            Actualización en tiempo real
          </p>
        </div>
      </main>

      {showEmergencyModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-surface-dark border border-slate-700 rounded-2xl w-full max-w-xs p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons-round text-3xl">phone_in_talk</span>
            </div>
            <h2 className="text-xl font-bold text-white text-center mb-2">Emergencias 112</h2>
            <p className="text-slate-400 text-sm text-center mb-6">¿Desea llamar al Servicio de Emergencias 112?</p>
            <div className="space-y-3">
              <button 
                className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors uppercase tracking-widest text-sm"
                onClick={() => setShowEmergencyModal(false)}
              >
                Llamar ahora
              </button>
              <button 
                className="w-full bg-slate-800 text-slate-400 font-bold py-3 rounded-xl transition-colors uppercase tracking-widest text-sm"
                onClick={() => setShowEmergencyModal(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsejosScreen;
