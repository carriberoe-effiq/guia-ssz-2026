import React from 'react';
import { Sponsor } from '../types';
import { SPONSORS } from '../data';

const BRAND_PATH = '/assets/brand/ssz';
const SPONSOR_PLACEHOLDER = `${BRAND_PATH}/sponsor_placeholder.svg`;

interface SponsorDetailScreenProps {
  sponsorId: string | null;
  onGoBack: () => void;
}

const SponsorDetailScreen: React.FC<SponsorDetailScreenProps> = ({ sponsorId, onGoBack }) => {
  const sponsor = SPONSORS.find(s => s.id === sponsorId);

  if (!sponsor) {
    return (
      <div className="flex flex-col min-h-screen bg-background-dark p-6 pt-20">
        <button onClick={onGoBack} className="mb-8 text-primary flex items-center gap-2">
          <span className="material-icons-round">arrow_back</span> Volver
        </button>
        <p className="text-slate-400 text-center">Patrocinador no encontrado.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="pt-12 pb-6 px-6 sticky top-0 z-40 bg-background-dark/95 backdrop-blur-md border-b border-slate-800 flex items-center gap-4">
        <button onClick={onGoBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 active:bg-slate-800 text-white transition-colors">
          <span className="material-icons-round">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold text-white tracking-tight">Colaborador</h1>
      </header>

      <main className="flex-1 p-6 pb-32">
        <div className="flex flex-col items-center mb-10">
          <div className="w-32 h-32 rounded-2xl bg-white p-4 flex items-center justify-center mb-6 shadow-xl border border-white/10">
            <img 
              src={sponsor.logo} 
              alt={sponsor.name} 
              className="max-w-full max-h-full object-contain" 
              onError={(e) => { e.currentTarget.src = SPONSOR_PLACEHOLDER; }}
            />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2 text-center">{sponsor.name}</h2>
          <p className="text-slate-400 text-sm leading-relaxed text-center px-4">
            {sponsor.description}
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {sponsor.phone && (
            <a
              href={`tel:${sponsor.phone}`}
              className="w-full py-4 bg-primary text-white font-bold rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-primary/20"
            >
              <span className="material-icons-round">phone</span>
              LLAMAR
            </a>
          )}

          {sponsor.website && (
            <a
              href={sponsor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <span className="material-icons-round">public</span>
              VISITAR WEB
            </a>
          )}

          {sponsor.email && (
            <a
              href={`mailto:${sponsor.email}`}
              className="w-full py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <span className="material-icons-round">email</span>
              ENVIAR EMAIL
            </a>
          )}

          {sponsor.mapsUrl && !sponsor.locations?.length && (
            <a
              href={sponsor.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-surface-dark border border-slate-700 text-slate-300 text-sm font-bold rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all"
            >
              <span className="material-icons-round text-primary">location_on</span>
              CÓMO LLEGAR
            </a>
          )}
        </div>

        {sponsor.locations?.length ? (
          <div className="space-y-3 mb-8">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 block text-center">
              Ubicaciones
            </span>

            {sponsor.locations.map((loc) => (
              <div key={loc.label} className="p-4 bg-card-dark rounded-xl border border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-white mb-1">{loc.label}</p>
                    <p className="text-xs text-slate-400 leading-relaxed">{loc.address}</p>
                  </div>
                  <div className="flex gap-2">
                    {loc.phone && (
                      <a
                        href={`tel:${loc.phone}`}
                        className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white active:scale-95 transition-all"
                        aria-label={`Llamar a ${loc.label}`}
                      >
                        <span className="material-icons-round text-base">phone</span>
                      </a>
                    )}
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-xl bg-surface-dark border border-slate-700 flex items-center justify-center text-slate-200 active:scale-95 transition-all"
                      aria-label={`Cómo llegar a ${loc.label}`}
                    >
                      <span className="material-icons-round text-base text-primary">location_on</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {sponsor.address && (
          <div className="p-4 bg-card-dark rounded-xl border border-slate-800 text-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 block">Ubicación</span>
            <p className="text-xs text-slate-400">{sponsor.address}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default SponsorDetailScreen;