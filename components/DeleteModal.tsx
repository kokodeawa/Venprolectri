import React, { useState } from 'react';
import { InventoryItem } from '../types';

interface DeleteModalProps {
  item: InventoryItem;
  onClose: () => void;
  onConfirm: (item: InventoryItem, quantity: number) => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ item, onClose, onConfirm }) => {
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0) {
      setError('La cantidad a eliminar debe ser mayor que cero.');
      return;
    }
    if (quantity > item.quantity) {
      setError(`No se puede eliminar más de la cantidad disponible (${item.quantity}).`);
      return;
    }
    onConfirm(item, quantity);
  };

  const handleDeleteAll = () => {
    onConfirm(item, item.quantity);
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
            <h3 className="text-xl font-bold text-red-600 dark:text-red-400">
                Eliminar Artículo
            </h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            {error && <p className="text-red-500 text-sm bg-red-100/50 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
            
            <div className="p-4 bg-black/5 dark:bg-white/5 rounded-md">
                <p className="font-bold text-lg text-gray-800 dark:text-gray-100">{item.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Cantidad disponible: <span className="font-semibold">{item.quantity}</span>
                </p>
            </div>

            <div>
              <label htmlFor="delete-quantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Cantidad a Eliminar
              </label>
              <input
                type="number"
                id="delete-quantity"
                value={quantity}
                onChange={(e) => {
                    const numValue = Math.max(1, Number(e.target.value));
                    setQuantity(isNaN(numValue) ? 1 : numValue);
                }}
                min="1"
                max={item.quantity}
                className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-red-500 focus:border-red-500 bg-white/80 dark:bg-gray-700/80"
                required
                autoFocus
              />
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Esta acción es para registrar mermas o pérdidas. Si la cantidad llega a 0, el artículo será eliminado del inventario.
            </p>
          </div>
          <div className="bg-black/5 dark:bg-white/5 px-6 py-4 flex justify-between items-center rounded-b-lg">
            <button
                type="button"
                onClick={handleDeleteAll}
                className="px-4 py-2 bg-transparent border border-red-500 rounded-md text-sm font-medium text-red-500 hover:bg-red-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500/50 transition-colors"
                >
                Eliminar Todo
            </button>
            <div className="flex space-x-3">
                <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                Cancelar
                </button>
                <button
                type="submit"
                className="px-4 py-2 bg-red-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500/50"
                >
                Confirmar Eliminación
                </button>
            </div>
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

export default DeleteModal;