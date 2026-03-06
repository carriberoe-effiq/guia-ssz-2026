import React, { useState } from 'react';
import { Screen } from '../types';
import { MUST_SEE_DATA, CITY_MUST_SEE_DATA } from '../data';
import SponsorBanner from '../components/SponsorBanner';
import { ImprescindiblesIllustration, CofradiaPlaceholderIllustration } from '../components/BrandIllustrations';

interface ImprescindiblesScreenProps {
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const ImprescindiblesScreen: React.FC<ImprescindiblesScreenProps> = ({ onNavigate, onGoBack, onSelectSponsor }) => {
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedItemId(expandedItemId === id ? null : id);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md border-b border-white/5 px-4 py-4 flex items-center justify-between">
        <button onClick={onGoBack} className="p-2 -ml-2 rounded-full hover:bg-white/10 text-white">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-white tracking-tight uppercase">Imprescindibles</h1>
        <button onClick={() => onNavigate(Screen.Mapa)} className="p-2 -mr-2 rounded-full text-primary">
          <span className="material-icons-round">map</span>
        </button>
      </header>

      <main className="p-5 pb-24 space-y-6">
        <SponsorBanner section={Screen.Imprescindibles} onSelectSponsor={onSelectSponsor} />
        
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold text-white leading-tight">
            Imprescindibles
          </h2>
        </div>

        <div className="space-y-4">
          {MUST_SEE_DATA.map((item) => (
            <div key={item.id} className="bg-card-dark rounded-2xl border border-slate-800 overflow-hidden shadow-lg transition-all duration-300">
              <div className="relative h-48 w-full group overflow-hidden bg-slate-900 flex items-center justify-center">
                {item.image && item.image.startsWith('http') ? (
                  <img 
                    src={item.image} 
                    alt={item.titleShort} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                ) : (
                  <ImprescindiblesIllustration className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-card-dark via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-5 right-5">
                   <h3 className="text-xl font-bold text-white drop-shadow-md">{item.titleShort}</h3>
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-1 gap-3">
                   <div className="flex gap-3">
                      <span className="material-icons-round text-primary text-lg shrink-0">info</span>
                      <p className="text-xs text-slate-300 leading-relaxed"><strong className="text-white">Qué es:</strong> {item.whatIs}</p>
                   </div>
                   <div className="flex gap-3">
                      <span className="material-icons-round text-primary text-lg shrink-0">schedule</span>
                      <p className="text-xs text-slate-300 leading-relaxed"><strong className="text-white">Cuándo:</strong> {item.when}</p>
                   </div>
                   <div className="flex gap-3">
                      <span className="material-icons-round text-primary text-lg shrink-0">place</span>
                      <p className="text-xs text-slate-300 leading-relaxed"><strong className="text-white">Dónde:</strong> {item.where}</p>
                   </div>
                </div>

                {expandedItemId === item.id && (
                  <div className="pt-4 border-t border-slate-800 space-y-5 animate-in fade-in slide-in-from-top-4 duration-300">
                    <div>
                      <h4 className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">Por qué es especial</h4>
                      <ul className="space-y-2">
                        {item.whySpecial.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-slate-400">
                            <span className="text-primary">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-bold text-holy-gold uppercase tracking-widest mb-2">Consejo práctico</h4>
                      <ul className="space-y-2">
                        {item.practicalTip.map((bullet, idx) => (
                          <li key={idx} className="flex gap-2 text-xs text-slate-400">
                            <span className="text-holy-gold">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 bg-surface-dark rounded-xl border border-slate-700">
                      <h4 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">Alternativa cercana</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.alternativeNearby}</p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Fuentes</h4>
                      <div className="flex flex-col gap-2">
                         {item.sources.map((src, idx) => (
                           <a key={idx} href={src} target="_blank" rel="noopener noreferrer" className="text-[10px] text-primary hover:underline truncate">
                             {src}
                           </a>
                         ))}
                      </div>
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => toggleExpand(item.id)}
                  className="w-full py-3 bg-slate-800/50 hover:bg-slate-800 text-slate-200 text-[10px] font-bold uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  {expandedItemId === item.id ? 'Ver menos' : 'Ver detalles completos'}
                  <span className={`material-icons-round text-sm transition-transform duration-300 ${expandedItemId === item.id ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-slate-800 space-y-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Zamora cuando no hay procesiones</h3>
            <p className="text-xs text-slate-400">Para completar la visita o para los huecos entre procesiones.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {CITY_MUST_SEE_DATA.map((cityItem) => (
              <div key={cityItem.id} className="p-4 bg-card-dark rounded-xl border border-slate-800 flex gap-4 items-start shadow-sm">
                 <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="material-icons-round text-primary">account_balance</span>
                 </div>
                 <div className="space-y-1 flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white leading-tight">{cityItem.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{cityItem.description}</p>
                    {cityItem.sources && (
                      <div className="pt-2 flex flex-wrap gap-2">
                        {cityItem.sources.map((src, idx) => (
                           <a key={idx} href={src} target="_blank" rel="noopener noreferrer" className="text-[9px] text-primary/70 hover:text-primary">
                             Fuente {idx + 1}
                           </a>
                        ))}
                      </div>
                    )}
                 </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="pt-10 space-y-6">
          <div className="bg-surface-dark p-6 rounded-2xl border border-slate-800 shadow-inner">
             <p className="text-sm text-slate-300 leading-relaxed text-center font-medium">
               "La Semana Santa en Zamora se vive en la calle, entre piedra románica, silencio y música devocional. Esta selección reúne momentos repartidos por días y estilos, pensados para orientarte sin dejar de lado la riqueza del resto de procesiones."
             </p>
          </div>

          <div className="flex flex-col items-center gap-4 text-center pb-10">
             <div className="w-12 h-px bg-slate-800"></div>
             <div className="space-y-2">
               <span className="text-[10px] font-bold text-holy-gold uppercase tracking-widest">Aviso de respeto</span>
               <p className="text-xs text-slate-500 leading-relaxed max-w-[300px]">
                 "En muchos tramos se guarda silencio: acompaña con respeto, sin obstaculizar y evitando flash. Si hay indicaciones de organización o seguridad, síguelas y deja siempre libres accesos y cruces."
               </p>
             </div>
             <div className="w-12 h-px bg-slate-800"></div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ImprescindiblesScreen;