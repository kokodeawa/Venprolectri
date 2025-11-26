import React, { useState, useMemo } from 'react';
import { HistoryEntry, HistoryType } from '../types';

interface HistoryViewProps {
  history: HistoryEntry[];
}

type FilterType = 'all' | HistoryType;

const HistoryView: React.FC<HistoryViewProps> = ({ history }) => {
    const [filter, setFilter] = useState<FilterType>('all');

    const filteredHistory = useMemo(() => {
        if (filter === 'all') return history;
        return history.filter(entry => entry.type === filter);
    }, [history, filter]);

    const getActionDetails = (entry: HistoryEntry) => {
        switch (entry.type) {
            case 'added':
                return <span className="text-green-600 dark:text-green-400 font-semibold">Agregado</span>;
            case 'edited':
                return <span className="text-yellow-600 dark:text-yellow-400 font-semibold">Editado</span>;
            case 'withdrawn':
                return <span className="text-orange-600 dark:text-orange-400 font-semibold">Retirado</span>;
            case 'deleted':
                return <span className="text-red-600 dark:text-red-400 font-semibold">Eliminado</span>;
            case 'planned':
                return <span className="text-blue-600 dark:text-blue-400 font-semibold">Planificado Cumplido</span>;
            default:
                return null;
        }
    }

    const getQuantityChange = (entry: HistoryEntry) => {
        if (entry.type === 'added' || entry.type === 'planned') return `+${entry.quantityChange}`;
        if (entry.type === 'deleted') return `-${Math.abs(entry.quantityChange)}`;
        // For withdrawn and edited
        if (entry.quantityChange > 0) return `+${entry.quantityChange}`;
        if (entry.quantityChange < 0) return `${entry.quantityChange}`;
        return 'Sin cambios';
    }

    const filters: { id: FilterType; label: string }[] = [
        { id: 'all', label: 'Todos' },
        { id: 'added', label: 'Agregados' },
        { id: 'edited', label: 'Editados' },
        { id: 'withdrawn', label: 'Retirados' },
        { id: 'deleted', label: 'Eliminados' },
        { id: 'planned', label: 'Planificados'},
    ];

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl shadow-lg rounded-xl overflow-hidden border border-white/30 h-full min-h-[500px] flex flex-col">
        <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Historial de Movimientos
            </h2>
            <div className="flex flex-wrap gap-2">
                {filters.map(f => (
                    <button
                        key={f.id}
                        onClick={() => setFilter(f.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            filter === f.id
                                ? 'bg-venpro-primary text-white shadow-md'
                                : 'bg-gray-200/50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="p-4 md:p-6 overflow-y-auto flex-grow">
            {filteredHistory.length > 0 ? (
                <ul className="space-y-4">
                    {filteredHistory.map(entry => (
                        <li key={entry.id} className="p-4 bg-white/50 dark:bg-gray-700/30 rounded-lg border border-gray-200/50 dark:border-gray-700/50 flex flex-col sm:flex-row justify-between sm:items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
                           <div className="flex-1">
                                <p className="font-bold text-gray-800 dark:text-gray-100">{entry.itemName}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {getActionDetails(entry)} en <span className="font-medium text-venpro-secondary">{entry.warehouseName}</span>
                                </p>
                           </div>
                           <div className="flex-1 text-left sm:text-center">
                                <p className={`text-sm font-bold ${
                                    entry.type === 'added' ? 'text-green-600 dark:text-green-400' : 
                                    entry.type === 'deleted' ? 'text-red-600 dark:text-red-400' :
                                    entry.type === 'withdrawn' ? 'text-orange-600 dark:text-orange-400' :
                                    entry.type === 'planned' ? 'text-blue-600 dark:text-blue-400' :
                                    'text-yellow-600 dark:text-yellow-400'
                                }`}>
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
                    <p className="text-gray-500 dark:text-gray-400">No hay movimientos registrados en esta sección.</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default HistoryView;
