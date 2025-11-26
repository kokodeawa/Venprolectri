import React from 'react';
import { HomeIcon } from './icons/HomeIcon';
import { HistoryIcon } from './icons/HistoryIcon';

interface BottomNavBarProps {
  activeView: 'inventory' | 'history';
  onViewChange: (view: 'inventory' | 'history') => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeView, onViewChange }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50 flex justify-around items-center h-16 pb-safe">
      <button
        onClick={() => onViewChange('inventory')}
        className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
          activeView === 'inventory' ? 'text-venpro-secondary' : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <HomeIcon active={activeView === 'inventory'} />
        <span className="text-xs font-medium">Inventario</span>
      </button>
      
      <button
        onClick={() => onViewChange('history')}
        className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
          activeView === 'history' ? 'text-venpro-secondary' : 'text-gray-500 dark:text-gray-400'
        }`}
      >
        <div className="transform scale-90">
            <HistoryIcon />
        </div>
        <span className="text-xs font-medium">Historial</span>
      </button>
    </div>
  );
};

export default BottomNavBar;