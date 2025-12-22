import React, { useState, useEffect } from 'react';
import { PlannedItem, Warehouse } from '../types';

interface PlannedItemFormModalProps {
  item: PlannedItem | null;
  warehouses: Warehouse[];
  onClose: () => void;
  onSave: (item: PlannedItem) => void;
}

const PlannedItemFormModal: React.FC<PlannedItemFormModalProps> = ({ item, warehouses, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    cost: '',
    warehouseId: warehouses[0]?.id || '',
    targetDate: new Date().toISOString().split('T')[0], // Default to today
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setFormData({ 
        name: item.name, 
        description: item.description, 
        quantity: item.quantity.toString(),
        cost: item.cost?.toString() || '',
        warehouseId: item.warehouseId,
        targetDate: item.targetDate,
      });
    }
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Basic validation for numeric fields
    if (name === 'quantity' && !/^\d*$/.test(value)) return;
    if (name === 'cost' && !/^\d*\.?\d{0,2}$/.test(value)) return;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim() || !formData.quantity || !formData.warehouseId || !formData.targetDate) {
      setError('Por favor, complete todos los campos obligatorios.');
      return;
    }
    const quantity = parseInt(formData.quantity, 10);
    const cost = formData.cost ? parseFloat(formData.cost) : undefined;
    
    if (quantity <= 0) {
      setError('La cantidad debe ser mayor a cero.');
      return;
    }

    onSave({
        ...formData,
        id: item?.id || '',
        quantity,
        cost,
    });
  };

  return (
    <div 
        className="fixed inset-0 bg-black/60 z-[60] flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {item ? 'Editar Artículo Planificado' : 'Planificar Nuevo Artículo'}
            </h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {error && <p className="text-red-500 text-sm mb-4 bg-red-100/50 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
            
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre del Artículo</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full input-style" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Cantidad</label>
                    <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required min="1" className="w-full input-style" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Costo Unitario (Opcional)</label>
                    <input type="text" name="cost" value={formData.cost} onChange={handleChange} placeholder="0.00" className="w-full input-style" />
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fecha de Llegada</label>
                    <input type="date" name="targetDate" value={formData.targetDate} onChange={handleChange} required className="w-full input-style" min={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bodega de Destino</label>
                    <select name="warehouseId" value={formData.warehouseId} onChange={handleChange} required className="w-full input-style">
                        {warehouses.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                    </select>
                </div>
            </div>

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descripción</label>
            <textarea name="description" rows={3} value={formData.description} onChange={handleChange} className="w-full input-style" />
          </div>

          <div className="bg-black/5 dark:bg-white/5 px-6 py-4 flex justify-end space-x-3 rounded-b-lg">
            <button type="button" onClick={onClose} className="px-4 py-2 btn-secondary">Cancelar</button>
            <button type="submit" className="px-4 py-2 btn-primary">Guardar Planificación</button>
          </div>
        </form>
      </div>
       <style>{`
        .input-style {
            @apply mt-1 w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80;
        }
        .btn-primary {
             @apply bg-venpro-primary border border-transparent rounded-md text-sm font-medium text-white hover:bg-venpro-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-venpro-primary/50;
        }
        .btn-secondary {
             @apply bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500;
        }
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

export default PlannedItemFormModal;
