import React from 'react';
import { Warehouse } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface DeleteWarehouseModalProps {
  warehouse: Warehouse;
  onClose: () => void;
  onConfirm: (id: string) => void;
}

const DeleteWarehouseModal: React.FC<DeleteWarehouseModalProps> = ({ warehouse, onClose, onConfirm }) => {
  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border-2 border-red-500/50 rounded-lg shadow-2xl w-full max-w-md transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 mb-4">
                <TrashIcon />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Eliminar Bodega
            </h3>
            <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                <p>¿Estás absolutamente seguro?</p>
                <p className="font-bold mt-2">Esta acción no se puede deshacer.</p>
                <p className="mt-2">
                    Esto eliminará permanentemente la bodega <strong className="text-red-500">{warehouse.name}</strong> y <strong className="text-red-500">todos los artículos</strong> que contiene.
                </p>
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
            type="button"
            onClick={() => onConfirm(warehouse.id)}
            className="px-4 py-2 bg-red-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500/50"
          >
            Sí, eliminar permanentemente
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

export default DeleteWarehouseModal;
