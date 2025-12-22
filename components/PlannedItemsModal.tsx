import React, { useState } from 'react';
import { PlannedItem, Warehouse } from '../types';
import PlannedItemFormModal from './PlannedItemFormModal';
import { PlusIcon } from './icons/PlusIcon';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface PlannedItemsModalProps {
  plannedItems: PlannedItem[];
  warehouses: Warehouse[];
  onClose: () => void;
  onSave: (item: PlannedItem, isEditing: boolean) => void;
  onDelete: (id: string) => void;
}

const PlannedItemsModal: React.FC<PlannedItemsModalProps> = ({ plannedItems, warehouses, onClose, onSave, onDelete }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PlannedItem | null>(null);

  const handleOpenForm = (item: PlannedItem | null) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setEditingItem(null);
    setIsFormOpen(false);
  };

  const handleSave = (item: PlannedItem) => {
    onSave(item, !!editingItem);
    handleCloseForm();
  };

  const getWarehouseName = (id: string) => warehouses.find(w => w.id === id)?.name || 'Desconocida';

  return (
    <>
      <div 
          className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
          onClick={onClose}
      >
        <div 
          className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50 flex justify-between items-center flex-shrink-0">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Gestionar Artículos Planificados
              </h3>
              <button
                onClick={() => handleOpenForm(null)}
                className="flex items-center gap-2 px-3 py-2 bg-venpro-primary text-white rounded-md text-sm font-medium hover:bg-venpro-primary/90 transition-colors"
              >
                <PlusIcon />
                Planificar Artículo
              </button>
          </div>
          
          <div className="p-6 overflow-y-auto flex-grow">
              {plannedItems.length > 0 ? (
                  <ul className="space-y-3">
                      {plannedItems.map(item => (
                          <li key={item.id} className="p-4 bg-black/5 dark:bg-white/5 rounded-md flex flex-col md:flex-row justify-between md:items-center gap-3">
                             <div className="flex-1">
                                <p className="font-bold text-gray-800 dark:text-gray-100">{item.name}</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Cantidad: <span className="font-medium">{item.quantity}</span> | Bodega: <span className="font-medium">{getWarehouseName(item.warehouseId)}</span>
                                </p>
                             </div>
                             <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white/50 dark:bg-gray-700/50 px-3 py-1 rounded-full">
                                <CalendarIcon />
                                <span>{new Date(item.targetDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}</span>
                             </div>
                             <div className="flex items-center gap-4 mt-2 md:mt-0">
                                <button
                                    onClick={() => handleOpenForm(item)}
                                    className="flex items-center gap-1.5 text-sm text-venpro-secondary hover:underline"
                                >
                                    <EditIcon/>
                                    Editar
                                </button>
                                <button
                                    onClick={() => onDelete(item.id)}
                                    className="flex items-center gap-1.5 text-sm text-red-500 hover:underline"
                                >
                                    <TrashIcon/>
                                    Eliminar
                                </button>
                             </div>
                          </li>
                      ))}
                  </ul>
              ) : (
                  <div className="text-center py-16">
                      <p className="text-gray-500 dark:text-gray-400">No hay artículos planificados.</p>
                       <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Planifica una futura llegada de material.</p>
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

      {isFormOpen && (
        <PlannedItemFormModal 
          item={editingItem}
          warehouses={warehouses}
          onClose={handleCloseForm}
          onSave={handleSave}
        />
      )}
    </>
  );
};

export default PlannedItemsModal;
