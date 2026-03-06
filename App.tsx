import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Screen, APP_YEAR } from './types';
import InicioScreen from './screens/InicioScreen';
import PlanScreen from './screens/PlanScreen';
import HorariosScreen from './screens/HorariosScreen';
import MapaScreen from './screens/MapaScreen';
import AgendaScreen from './screens/AgendaScreen';
import ImprescindiblesScreen from './screens/ImprescindiblesScreen';
import ConsejosScreen from './screens/ConsejosScreen';
import DetalleScreen from './screens/DetalleScreen';
import ConsejoDetalleScreen from './screens/ConsejoDetalleScreen';
import DetalleDiaScreen from './screens/DetalleDiaScreen';
import DetalleZonaScreen from './screens/DetalleZonaScreen';
import SponsorDetailScreen from './screens/SponsorDetailScreen';
import Navigation from './components/Navigation';

const STORAGE_KEY = `ssz_plan_${APP_YEAR}`;

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Inicio);
  const [history, setHistory] = useState<Screen[]>([]);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [selectedTipId, setSelectedTipId] = useState<number | null>(null);
  const [selectedSponsorId, setSelectedSponsorId] = useState<string | null>(null);
  const [selectedDayInfo, setSelectedDayInfo] = useState<{name: string, date: string} | null>(null);
  const [selectedZoneInfo, setSelectedZoneInfo] = useState<{title: string, desc: string, img: string} | null>(null);
  const [hasSavedPlan, setHasSavedPlan] = useState<boolean>(false);

  // Ref para el contenedor principal de scroll
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const checkPlan = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      setHasSavedPlan(!!saved);
    };
    checkPlan();
    window.addEventListener('storage', checkPlan);
    return () => window.removeEventListener('storage', checkPlan);
  }, []);

  // Efecto para forzar scroll al inicio en cada cambio de pantalla
  useLayoutEffect(() => {
    // Espera al siguiente frame para asegurar que la pantalla nueva ya está pintada
    requestAnimationFrame(() => {
      try {
        // 1) Si el scroll está en el contenedor main:
        mainRef.current?.scrollTo({ top: 0, behavior: 'auto' });
        // 2) Si el scroll real está en la página (window):
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        // 3) Fallback extra (algunos móviles):
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      } catch (err) {
        console.error("Scroll reset error:", err);
      }
    });
  }, [currentScreen]);

  const navigateTo = (screen: Screen, resetHistory: boolean = false) => {
    if (resetHistory) {
      setHistory([]);
    } else {
      setHistory(prev => [...prev, currentScreen]);
    }
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (history.length > 0) {
      const newHistory = [...history];
      const prev = newHistory.pop();
      setHistory(newHistory);
      if (prev) setCurrentScreen(prev);
    } else {
      setCurrentScreen(Screen.Inicio);
    }
  };

  const handleNavigateToDetalle = (id: string) => {
    setSelectedItemId(id);
    navigateTo(Screen.Detalle);
  };

  const handleNavigateToConsejoDetalle = (id: number) => {
    setSelectedTipId(id);
    navigateTo(Screen.ConsejoDetalle);
  };

  const handleNavigateToSponsorDetail = (id: string) => {
    setSelectedSponsorId(id);
    navigateTo(Screen.SponsorDetail);
  };

  const handleNavigateToDetalleDia = (name: string, date: string) => {
    setSelectedDayInfo({ name, date });
    navigateTo(Screen.DetalleDia);
  };

  const handleNavigateToDetalleZona = (title: string, desc: string, img: string) => {
    setSelectedZoneInfo({ title, desc, img });
    navigateTo(Screen.DetalleZona);
  };

  const handleClearPlan = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHasSavedPlan(false);
    navigateTo(Screen.Plan, true);
  };

  const handlePlanSaved = () => {
    setHasSavedPlan(true);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.Inicio: 
        return <InicioScreen 
          onNavigate={(s) => navigateTo(s, s === Screen.Inicio)} 
          hasSavedPlan={hasSavedPlan} 
          onClearPlan={handleClearPlan} 
          onSelectSponsor={handleNavigateToSponsorDetail}
        />;
      case Screen.Plan: 
        return <PlanScreen 
          onNavigate={(s) => navigateTo(s)}
          onPlanSaved={handlePlanSaved}
          onClearPlan={handleClearPlan}
          onSelectDay={handleNavigateToDetalleDia}
          onSelectZone={handleNavigateToDetalleZona}
          onGoBack={goBack}
          onSelectSponsor={handleNavigateToSponsorDetail}
          onSelectProcession={handleNavigateToDetalle}
        />;
      case Screen.Horarios: 
        return <HorariosScreen onNavigate={navigateTo} onSelectProcession={handleNavigateToDetalle} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.Mapa: 
        return <MapaScreen onNavigate={navigateTo} onSelectProcession={handleNavigateToDetalle} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.Agenda: 
        return <AgendaScreen onNavigate={navigateTo} onSelectProcession={handleNavigateToDetalle} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.Imprescindibles: 
        return <ImprescindiblesScreen onNavigate={navigateTo} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.Consejos: 
        return <ConsejosScreen onNavigate={navigateTo} onSelectTip={handleNavigateToConsejoDetalle} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.Detalle: 
        return <DetalleScreen itemId={selectedItemId} onNavigate={navigateTo} onGoBack={goBack} onSelectSponsor={handleNavigateToSponsorDetail} />;
      case Screen.ConsejoDetalle: 
        return <ConsejoDetalleScreen tipId={selectedTipId} onNavigate={navigateTo} onGoBack={goBack} />;
      case Screen.DetalleDia:
        return <DetalleDiaScreen dayInfo={selectedDayInfo} onNavigate={navigateTo} onGoBack={goBack} onSelectProcession={handleNavigateToDetalle} />;
      case Screen.DetalleZona:
        return <DetalleZonaScreen zoneInfo={selectedZoneInfo} onNavigate={navigateTo} onGoBack={goBack} />;
      case Screen.SponsorDetail:
        return <SponsorDetailScreen sponsorId={selectedSponsorId} onGoBack={goBack} />;
      default: 
        return <InicioScreen onNavigate={(s) => navigateTo(s, true)} hasSavedPlan={hasSavedPlan} onClearPlan={handleClearPlan} onSelectSponsor={handleNavigateToSponsorDetail} />;
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-background-dark font-display antialiased select-none">
      <div className="w-full max-md bg-white dark:bg-background-dark shadow-2xl min-h-screen relative flex flex-col overflow-x-hidden">
        <div className="h-10 shrink-0 bg-transparent" />
        <main ref={mainRef} className="flex-1 overflow-y-auto no-scrollbar">
          {renderScreen()}
        </main>
        <Navigation currentScreen={currentScreen} onNavigate={(s) => navigateTo(s, true)} />
      </div>
    </div>
  );
};

export default App;