import React, { useState, useEffect } from 'react';
import { Warehouse } from '../types';

interface EditWarehouseModalProps {
  warehouse: Warehouse;
  onClose: () => void;
  onSave: (id: string, newName: string) => void;
}

const EditWarehouseModal: React.FC<EditWarehouseModalProps> = ({ warehouse, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (warehouse) {
      setName(warehouse.name);
    }
  }, [warehouse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('El nombre de la bodega es obligatorio.');
      return;
    }
    onSave(warehouse.id, name);
  };

  return (
    <div 
        className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-md transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Editar Nombre de Bodega
            </h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            {error && <p className="text-red-500 text-sm bg-red-100/50 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
            <div>
              <label htmlFor="warehouse-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nombre de la Bodega
              </label>
              <input
                type="text"
                id="warehouse-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                required
                autoFocus
              />
            </div>
          </div>
          <div className="bg-black/5 dark:bg-white/5 px-6 py-4 flex justify-end space-x-3 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-venpro-primary border border-transparent rounded-md text-sm font-medium text-white hover:bg-venpro-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-venpro-primary/50"
            >
              Guardar Cambios
            </button>
          </div>
        </form>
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

export default EditWarehouseModal;
