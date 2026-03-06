
import React from 'react';
import { Screen } from '../types';

interface NavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentScreen, onNavigate }) => {
  const navItems = [
    { id: Screen.Inicio, label: 'Inicio', icon: 'home' },
    { id: Screen.Horarios, label: 'Horarios', icon: 'calendar_today' },
    { id: Screen.Mapa, label: 'Mapa', icon: 'map' },
    { id: Screen.Agenda, label: 'Agenda', icon: 'format_list_bulleted' },
    { id: Screen.Plan, label: 'Mi Plan', icon: 'star' }
  ];

  return (
    <nav className="bg-background-dark/95 backdrop-blur-lg border-t border-white/5 px-4 py-3 flex justify-between items-center z-50 sticky bottom-0">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
            currentScreen === item.id ? 'text-primary' : 'text-white/40'
          }`}
        >
          <span className="material-icons-round text-2xl">{item.icon}</span>
          <span className="text-[10px] font-bold tracking-tight uppercase">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
