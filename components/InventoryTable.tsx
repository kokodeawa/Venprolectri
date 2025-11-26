import React from 'react';
import { InventoryItem, SortOrder } from '../types';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';
import { SortIcon } from './icons/SortIcon';
import { WithdrawIcon } from './icons/WithdrawIcon';

interface InventoryTableProps {
  items: InventoryItem[];
  sortOrder: SortOrder;
  onSort: () => void;
  onEdit: (item: InventoryItem) => void;
  onWithdraw: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
}

const InventoryTable: React.FC<InventoryTableProps> = ({ items, sortOrder, onSort, onEdit, onWithdraw, onDelete }) => {
  const formatCurrency = (value?: number) => {
    if (value === undefined || value === null) return 'Sin valor asignado';
    return `$${value.toFixed(2)}`;
  }
  
  return (
    <div className="overflow-x-auto">
        {/* Desktop View */}
      <table className="min-w-full divide-y divide-gray-200/50 dark:divide-gray-700/50 hidden md:table">
        <thead className="bg-black/5 dark:bg-white/5">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              <button onClick={onSort} className="flex items-center gap-2 group">
                Artículo
                <SortIcon order={sortOrder} />
              </button>
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Descripción
            </th>
            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Cantidad
            </th>
             <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Costo Unitario
            </th>
            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Costo Total
            </th>
            <th scope="col" className="relative px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/50 dark:divide-gray-700/50">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{item.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-normal max-w-sm">
                <div className="text-sm text-gray-500 dark:text-gray-400">{item.description}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center">
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    item.quantity > 20 ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200' :
                    item.quantity > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200' :
                    'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'
                }`}>
                  {item.quantity}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-gray-600 dark:text-gray-400">
                {formatCurrency(item.cost)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-semibold text-gray-800 dark:text-gray-200">
                {item.cost !== undefined ? formatCurrency(item.cost * item.quantity) : 'N/A'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <div className="flex items-center justify-center space-x-4">
                    <button onClick={() => onEdit(item)} className="text-venpro-primary hover:text-venpro-primary/80 dark:text-venpro-secondary dark:hover:text-venpro-secondary/80 transition-colors" aria-label="Editar">
                        <PencilIcon />
                    </button>
                    <button onClick={() => onWithdraw(item)} className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300 transition-colors" aria-label="Retirar">
                        <WithdrawIcon />
                    </button>
                    <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 transition-colors" aria-label="Eliminar">
                        <TrashIcon />
                    </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Mobile View */}
      <div className="md:hidden space-y-4">
        <div className="flex justify-end">
            <button onClick={onSort} className="flex items-center gap-2 group text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-200/50 dark:bg-gray-700/50 px-3 py-1 rounded-md">
                Ordenar por nombre
                <SortIcon order={sortOrder} />
            </button>
        </div>
        {items.map(item => (
            <div key={item.id} className="bg-white/80 dark:bg-gray-800/80 rounded-lg shadow-md p-4 border border-gray-200/50 dark:border-gray-700/50">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white flex-1 pr-2">{item.name}</h3>
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full flex-shrink-0 ${
                        item.quantity > 20 ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200' :
                        item.quantity > 0 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-200' :
                        'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200'
                    }`}>
                        {item.quantity}
                    </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{item.description}</p>
                 <div className="mt-3 pt-3 border-t border-gray-200/50 dark:border-gray-700/50 space-y-1 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Costo Unitario:</span>
                        <span className="font-medium text-gray-700 dark:text-gray-300">{formatCurrency(item.cost)}</span>
                    </div>
                     <div className="flex justify-between">
                        <span className="text-gray-500 dark:text-gray-400">Costo Total:</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">{item.cost !== undefined ? formatCurrency(item.cost * item.quantity) : 'N/A'}</span>
                    </div>
                </div>
                <div className="flex justify-end space-x-4 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button onClick={() => onEdit(item)} className="text-venpro-primary hover:text-venpro-primary/80 dark:text-venpro-secondary dark:hover:text-venpro-secondary/80 transition-colors flex items-center gap-1" aria-label="Editar">
                        <PencilIcon /> Editar
                    </button>
                     <button onClick={() => onWithdraw(item)} className="text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300 transition-colors flex items-center gap-1" aria-label="Retirar">
                        <WithdrawIcon /> Retirar
                    </button>
                    <button onClick={() => onDelete(item)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 transition-colors flex items-center gap-1" aria-label="Eliminar">
                        <TrashIcon /> Eliminar
                    </button>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default InventoryTable;
