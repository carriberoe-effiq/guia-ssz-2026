
import React, { useRef } from 'react';
import { Screen, Brotherhood, KeyPoint } from '../types';
import { PROCESSIONS_2025, BROTHERHOODS } from '../data';
import { HeroCatedralIllustration, CofradiaPlaceholderIllustration } from '../components/BrandIllustrations';
import SponsorBanner from '../components/SponsorBanner';

interface DetalleScreenProps {
  itemId: string | null;
  onNavigate: (screen: Screen) => void;
  onGoBack: () => void;
  onSelectSponsor: (id: string) => void;
}

const DetalleScreen: React.FC<DetalleScreenProps> = ({ itemId, onNavigate, onGoBack, onSelectSponsor }) => {
  const pointsSectionRef = useRef<HTMLDivElement>(null);
  const item = PROCESSIONS_2025.find(p => p.id === itemId);
  const brotherhood = item?.brotherhoodId ? BROTHERHOODS.find(b => b.id === item.brotherhoodId) : null;

  if (!item) {
    return (
      <div className="flex flex-col min-h-screen bg-background-dark p-6 pt-20">
        <button onClick={onGoBack} className="mb-8 text-primary flex items-center gap-2">
          <span className="material-icons-round">arrow_back</span> Volver
        </button>
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <span className="material-icons-round text-6xl text-slate-700">info</span>
          <p className="text-slate-400">Información no disponible.</p>
        </div>
      </div>
    );
  }

  // Construir la lista allPoints
  const rawPoints: KeyPoint[] = [];
  if (item.keyPointTitle && item.mapOpenUrl) {
    rawPoints.push({ label: item.keyPointTitle, mapOpenUrl: item.mapOpenUrl });
  }
  if (item.keyPoints) {
    rawPoints.push(...item.keyPoints);
  }

  // Deduplicar por mapOpenUrl
  const allPoints = rawPoints.filter((v, i, a) => a.findIndex(t => t.mapOpenUrl === v.mapOpenUrl) === i);

  const handleLocalizePoint = (mapUrl: string) => {
    window.open(mapUrl, "_blank", "noopener,noreferrer");
  };

  const handleLocalizeMain = () => {
    if (allPoints.length === 1) {
      handleLocalizePoint(allPoints[0].mapOpenUrl);
    } else if (allPoints.length > 1) {
      pointsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <div className="relative h-[35vh] w-full overflow-hidden shrink-0 bg-slate-900 flex items-center justify-center">
        {item.image && item.image.startsWith('http') ? (
          <img 
            alt={item.name} 
            className="w-full h-full object-cover" 
            src={item.image} 
            onError={(e) => { 
               const target = e.currentTarget;
               if (!target.dataset.fallback) {
                 target.dataset.fallback = 'true';
                 target.style.display = 'none';
                 const parent = target.parentElement;
                 if (parent) {
                    const hero = document.createElement('div');
                    hero.className = "w-full h-full";
                    parent.appendChild(hero);
                    parent.classList.add('bg-slate-900');
                 }
               }
            }}
          />
        ) : (
          <HeroCatedralIllustration className="w-full h-full object-cover opacity-80" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-black/30"></div>
        <button 
          onClick={onGoBack} 
          className="absolute top-12 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white active:scale-90 transition-all"
        >
          <span className="material-icons-round">arrow_back</span>
        </button>
      </div>

      <main className="px-6 py-8 space-y-6">
        <SponsorBanner section={Screen.Detalle} onSelectSponsor={onSelectSponsor} />

        <div>
          <div className="flex justify-between items-start mb-2">
             <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-primary text-white rounded">
                PROCESIÓN
             </span>
          </div>
          <h1 className="text-2xl font-bold text-white leading-tight mb-2">{item.name}</h1>
          <div className="flex items-center gap-4 text-slate-400 text-xs">
            <div className="flex items-center gap-1">
              <span className="material-icons-round text-xs">schedule</span>
              {item.time} h
            </div>
            <div className="flex items-center gap-1">
              <span className="material-icons-round text-xs">calendar_today</span>
              {item.dayLabel}
            </div>
          </div>
        </div>

        <div className="bg-card-dark rounded-xl p-5 border border-slate-800 space-y-5">
          <div className="flex items-start gap-3">
            <span className="material-icons-round text-primary mt-0.5">church</span>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cofradía / Hermandad</p>
              <p className="text-white text-sm font-medium">{item.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="material-icons-round text-primary mt-0.5">login</span>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Sale desde</p>
              <p className="text-white text-sm font-medium">{item.startPlace || '—'}</p>
            </div>
          </div>

          {allPoints.length > 0 && (
            <div ref={pointsSectionRef} className="pt-4 border-t border-slate-800 space-y-4 scroll-mt-24">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest text-primary">Puntos clave</p>
              <div className="space-y-4">
                {allPoints.map((point, idx) => (
                  <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/5 flex flex-col gap-3">
                    <div className="flex flex-col">
                      <p className="text-white text-sm font-bold leading-tight">{point.label}</p>
                      {point.description && (
                        <p className="text-slate-400 text-xs mt-1 leading-relaxed italic">{point.description}</p>
                      )}
                    </div>
                    <button 
                      onClick={() => handleLocalizePoint(point.mapOpenUrl)}
                      className="w-full py-2.5 rounded-lg bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                      <span className="material-icons-round text-sm">map</span>
                      Ver el mapa
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="pt-4 border-t border-slate-800">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 text-primary">Recorrido</p>
            <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-wrap break-words">
              {item.routeText || '—'}
            </p>
          </div>
        </div>

        <div className="bg-card-dark rounded-xl p-5 border border-slate-800 space-y-4">
          <h3 className="text-lg font-bold text-white border-b border-slate-700 pb-2">Cofradía / Hermandad</h3>
          
          {brotherhood ? (
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nombre</p>
                <p className="text-white text-sm">{brotherhood.name}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Día</p>
                  <p className="text-white text-sm">{brotherhood.processionDay}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fundación</p>
                  <p className="text-white text-sm">{brotherhood.foundation}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Hermanos</p>
                <p className="text-white text-sm">{brotherhood.brothers}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Hábito</p>
                <p className="text-slate-300 text-xs leading-relaxed">{brotherhood.habit || '—'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Pasos / Titulares</p>
                <ul className="list-disc list-inside text-slate-300 text-xs space-y-1 mt-1">
                  {brotherhood.pasosOrTitulares.map((p, i) => <li key={i}>{p}</li>)}
                  {brotherhood.pasosOrTitulares.length === 0 && <li>—</li>}
                </ul>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center py-4 space-y-3">
               <CofradiaPlaceholderIllustration className="w-20 h-20 opacity-40" />
            </div>
          )}
        </div>

        {allPoints.length > 0 && (
          <button 
            onClick={handleLocalizeMain}
            className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-icons-round">
              {allPoints.length > 1 ? 'list' : 'map'}
            </span>
            {allPoints.length > 1 ? `Puntos clave (${allPoints.length})` : 'Ver el mapa'}
          </button>
        )}
      </main>
    </div>
  );
};

export default DetalleScreen;