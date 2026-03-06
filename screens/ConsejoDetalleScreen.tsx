
import React from 'react';
import { Screen } from '../types';

interface ConsejoDetalleScreenProps {
  tipId: number | null;
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
}

const ConsejoDetalleScreen: React.FC<ConsejoDetalleScreenProps> = ({ tipId, onNavigate, onGoBack }) => {
  const tipsContent = [
    {
      title: 'Vestimenta y Clima',
      icon: 'checkroom',
      color: 'text-blue-400',
      bullets: [
        'Utilice ropa de abrigo térmica, las temperaturas bajan drásticamente por la noche.',
        'Se recomienda calzado cómodo y cerrado para caminar por el casco antiguo empedrado.',
        'Lleve siempre un paraguas plegable o chubasquero ante posibles cambios de tiempo.',
        'Los guantes son esenciales durante las procesiones de madrugada.',
        'Evite prendas excesivamente voluminosas que dificulten el paso en zonas estrechas.'
      ]
    },
    {
      title: 'Respeto y Silencio',
      icon: 'volume_off',
      color: 'text-purple-400',
      bullets: [
        'El silencio es la seña de identidad de Zamora; manténgalo durante todo el desfile.',
        'Ponga su teléfono móvil en silencio o modo avión al paso de las imágenes.',
        'No cruce entre las filas de cofrades ni interrumpa la formación bajo ningún concepto.',
        'Evite el uso de flash si realiza fotografías para no deslumbrar a los cargadores.',
        'Respete los espacios acotados para personas con movilidad reducida.'
      ]
    },
    {
      title: 'Puntos de Seguridad',
      icon: 'health_and_safety',
      color: 'text-emerald-400',
      bullets: [
        'Identifique los puestos de Cruz Roja ubicados en Plaza Mayor y Catedral.',
        'En caso de aglomeración, localice siempre la salida más cercana.',
        'Mantenga a los niños siempre localizados y con un teléfono de contacto escrito.',
        'Siga siempre las instrucciones del personal de Protección Civil y Policía.',
        'No obstaculice las vías de evacuación señalizadas en los itinerarios.'
      ]
    },
    {
      title: 'Aseos y Servicios',
      icon: 'wc',
      color: 'text-amber-400',
      bullets: [
        'Existen aseos públicos reforzados en la Plaza de la Constitución.',
        'Localice las farmacias de guardia abiertas 24h en el mapa interactivo.',
        'Las fuentes de agua potable se encuentran operativas en los parques principales.',
        'Muchos establecimientos hosteleros colaboran con el acceso a servicios.',
        'Consulte el horario especial de los museos durante la semana.'
      ]
    },
    {
      title: 'Transporte y Accesos',
      icon: 'directions_bus',
      color: 'text-slate-400',
      bullets: [
        'El casco antiguo es peatonal durante las procesiones; use los parkings disuasorios.',
        'Los autobuses urbanos tienen horarios y rutas especiales tras las salidas.',
        'Tenga en cuenta los cortes de tráfico 1 hora antes de cada inicio procesional.',
        'Se recomienda el acceso a pie al centro de la ciudad para evitar atascos.',
        'Use las aplicaciones de transporte para ver cambios de última hora.'
      ]
    }
  ];

  const currentTip = tipId !== null ? tipsContent[tipId] : null;

  if (!currentTip) {
    return (
      <div className="flex flex-col min-h-screen bg-background-dark p-6 pt-20">
        <button onClick={onGoBack} className="mb-8 text-primary flex items-center gap-2">
          <span className="material-icons-round">arrow_back</span> Volver
        </button>

      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="pt-12 pb-6 px-6 sticky top-0 z-40 bg-background-dark/95 backdrop-blur-md border-b border-slate-800 flex items-center gap-4">
        <button onClick={onGoBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 active:bg-slate-800 text-white transition-colors">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold text-white tracking-tight">{currentTip.title}</h1>
      </header>

      <main className="flex-1 p-6 pb-32">
        <div className="flex flex-col items-center mb-10">
           <div className={`w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4 ${currentTip.color}`}>
              <span className="material-icons-round text-5xl">{currentTip.icon}</span>
           </div>
           <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Consejos y Recomendaciones</span>
        </div>

        <div className="space-y-6">
          {currentTip.bullets.map((bullet, index) => (
            <div key={index} className="flex gap-4 group animate-in slide-in-from-bottom duration-300" style={{ animationDelay: `${index * 100}ms` }}>
              <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 ${currentTip.color}`}>
                <span className="font-bold text-xs">{index + 1}</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed pt-1.5">{bullet}</p>
            </div>
          ))}
        </div>

        <button 
          onClick={onGoBack}
          className="w-full mt-12 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95"
        >
          VOLVER A CONSEJOS
        </button>
      </main>
    </div>
  );
};

export default ConsejoDetalleScreen;
