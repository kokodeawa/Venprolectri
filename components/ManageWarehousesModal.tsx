import React, { useState } from 'react';
import { Warehouse } from '../types';
import AddWarehouseModal from './AddWarehouseModal';
import EditWarehouseModal from './EditWarehouseModal';
import { PlusIcon } from './icons/PlusIcon';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ManageWarehousesModalProps {
  warehouses: Warehouse[];
  onClose: () => void;
  onAddWarehouse: (name: string) => void;
  onUpdateWarehouse: (id: string, newName: string) => void;
  onDeleteWarehouse: (warehouse: Warehouse) => void;
}

const ManageWarehousesModal: React.FC<ManageWarehousesModalProps> = ({ warehouses, onClose, onAddWarehouse, onUpdateWarehouse, onDeleteWarehouse }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);

  const handleAdd = (name: string) => {
    onAddWarehouse(name);
    setIsAddModalOpen(false);
  }

  const handleUpdate = (id: string, newName: string) => {
    onUpdateWarehouse(id, newName);
    setEditingWarehouse(null);
  }

  return (
    <>
      <div 
          className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
          onClick={onClose}
      >
        <div 
          className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-lg h-[70vh] flex flex-col transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50 flex justify-between items-center flex-shrink-0">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Gestionar Bodegas
              </h3>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 px-3 py-2 bg-venpro-primary text-white rounded-md text-sm font-medium hover:bg-venpro-primary/90 transition-colors"
              >
                <PlusIcon />
                Nueva Bodega
              </button>
          </div>
          
          <div className="p-6 overflow-y-auto flex-grow">
              {warehouses.length > 0 ? (
                  <ul className="space-y-3">
                      {warehouses.map(w => (
                          <li key={w.id} className="p-3 bg-black/5 dark:bg-white/5 rounded-md flex justify-between items-center">
                             <span className="font-medium text-gray-800 dark:text-gray-100">{w.name}</span>
                             <div className="flex items-center gap-4">
                                <button
                                    onClick={() => setEditingWarehouse(w)}
                                    className="flex items-center gap-1.5 text-sm text-venpro-secondary hover:underline"
                                >
                                    <EditIcon/>
                                    Editar
                                </button>
                                <button
                                    onClick={() => onDeleteWarehouse(w)}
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
                      <p className="text-gray-500 dark:text-gray-400">No hay bodegas creadas.</p>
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

      {isAddModalOpen && (
        <AddWarehouseModal 
          onClose={() => setIsAddModalOpen(false)}
          onSave={handleAdd}
        />
      )}

      {editingWarehouse && (
        <EditWarehouseModal 
          warehouse={editingWarehouse}
          onClose={() => setEditingWarehouse(null)}
          onSave={handleUpdate}
        />
      )}
    </>
  );
};

export default ManageWarehousesModal;
