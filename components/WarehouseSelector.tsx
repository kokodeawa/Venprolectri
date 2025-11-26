import React from 'react';
import { Warehouse } from '../types';

interface WarehouseSelectorProps {
    warehouses: Warehouse[];
    selectedWarehouseId: string | null;
    onSelectWarehouse: (id: string) => void;
}

const WarehouseSelector: React.FC<WarehouseSelectorProps> = ({ warehouses, selectedWarehouseId, onSelectWarehouse }) => {
    return (
        <div className="border-b border-gray-300/50 dark:border-gray-700/50 pb-4 mb-4">
            <div className="flex items-center space-x-2 overflow-x-auto scrollbar-hide">
                {warehouses.map(warehouse => (
                    <button
                        key={warehouse.id}
                        onClick={() => onSelectWarehouse(warehouse.id)}
                        className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                            selectedWarehouseId === warehouse.id
                                ? 'bg-venpro-secondary text-white shadow-md'
                                : 'bg-white/50 dark:bg-gray-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                    >
                        {warehouse.name}
                    </button>
                ))}
            </div>
             <style>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
             `}</style>
        </div>
    );
};

export default WarehouseSelector;