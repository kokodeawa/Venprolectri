import React from 'react';
import { HistoryEntry } from '../types';

interface HistoryModalProps {
  history: HistoryEntry[];
  onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ history, onClose }) => {

    const getActionDetails = (entry: HistoryEntry) => {
        switch (entry.type) {
            case 'added':
                return <span className="text-green-600 dark:text-green-400 font-semibold">Agregado</span>;
            case 'edited':
                return <span className="text-yellow-600 dark:text-yellow-400 font-semibold">Editado</span>;
            case 'deleted':
                return <span className="text-red-600 dark:text-red-400 font-semibold">Eliminado</span>;
            default:
                return null;
        }
    }

    const getQuantityChange = (entry: HistoryEntry) => {
        if (entry.type === 'added') return `+${entry.quantityChange}`;
        if (entry.type === 'deleted') return `-${entry.quantityChange}`;
        if (entry.quantityChange > 0) return `+${entry.quantityChange}`;
        if (entry.quantityChange < 0) return `${entry.quantityChange}`;
        return 'Sin cambios';
    }


  return (
    <div 
        className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-2xl h-[70vh] flex flex-col transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50 flex-shrink-0">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Historial de Movimientos
            </h3>
        </div>
        
        <div className="p-6 overflow-y-auto flex-grow">
            {history.length > 0 ? (
                <ul className="space-y-4">
                    {history.map(entry => (
                        <li key={entry.id} className="p-4 bg-black/5 dark:bg-white/5 rounded-md flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                           <div className="flex-1">
                                <p className="font-bold text-gray-800 dark:text-gray-100">{entry.itemName}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {/* FIX: Pass the 'entry' object to the getActionDetails function. */}
                                    {getActionDetails(entry)} en <span className="font-medium">{entry.warehouseName}</span>
                                </p>
                           </div>
                           <div className="flex-1 text-left sm:text-center">
                                <p className={`text-sm font-bold ${entry.type === 'added' ? 'text-green-600 dark:text-green-400' : entry.type === 'deleted' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                                    Cambio: {getQuantityChange(entry)}
                                </p>
                           </div>
                           <div className="flex-1 text-left sm:text-right">
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    {entry.timestamp.toLocaleString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </p>
                           </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="text-center py-16">
                    <p className="text-gray-500 dark:text-gray-400">No hay movimientos registrados.</p>
                </div>
            )}
        </div>

        <div className="bg-black/5 dark:bg-white/5 px-6 py-4 flex justify-end rounded-b-lg flex-shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cerrar
            </button>
        </div>
      </div>
       <style>{`
        @keyframes modal-enter {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-modal-enter {
            animation: modal-enter 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default HistoryModal;