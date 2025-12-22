import React, { useState, useEffect } from 'react';
import { InventoryItem, Warehouse } from '../types';
import { generateDescription } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';

interface ItemFormModalProps {
  item: InventoryItem | null;
  warehouses: Warehouse[];
  selectedWarehouseId: string | null;
  onClose: () => void;
  onSave: (item: InventoryItem) => void;
}

const ItemFormModal: React.FC<ItemFormModalProps> = ({ item, warehouses, selectedWarehouseId, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    cost: '',
    warehouseId: selectedWarehouseId || '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setFormData({ 
        name: item.name, 
        description: item.description, 
        quantity: item.quantity.toString(),
        cost: item.cost?.toString() || '',
        warehouseId: item.warehouseId 
      });
    } else {
      setFormData({ 
        name: '', 
        description: '', 
        quantity: '', 
        cost: '',
        warehouseId: selectedWarehouseId || '' 
      });
    }
  }, [item, selectedWarehouseId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'quantity') {
      if (/^\d*$/.test(value)) {
        setFormData(prev => ({ ...prev, [name]: value }));
      }
    } else if (name === 'cost') {
        // Permitir números y un solo punto decimal, evitando signos negativos en la entrada
        if (/^\d*\.?\d{0,2}$/.test(value)) {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError('El nombre del artículo es obligatorio.');
      return;
    }

    const quantity = parseInt(formData.quantity, 10) || 0;
    const costValue = formData.cost.trim();
    let cost: number | undefined = undefined;

    if (quantity < 0) {
      setError('La cantidad no puede ser negativa.');
      return;
    }

    if (costValue) {
        cost = parseFloat(costValue);
        if (isNaN(cost)) {
            setError('El costo debe ser un número válido.');
            return;
        }
        if (cost < 0) {
            setError('El costo no puede ser negativo.');
            return;
        }
    }

    if (!formData.warehouseId) {
        setError('Debe seleccionar una bodega.');
        return;
    }

    onSave({ ...formData, quantity, cost, id: item?.id || '' });
  };

  const handleGenerateDescription = async () => {
      if (!formData.name) {
          alert('Por favor, introduce un nombre para el artículo primero.');
          return;
      }
      setIsGenerating(true);
      try {
          const description = await generateDescription(formData.name);
          setFormData(prev => ({ ...prev, description }));
      } catch (err) {
          console.error("Error generating description:", err);
          alert('No se pudo generar la descripción. Revisa la consola para más detalles.');
      } finally {
          setIsGenerating(false);
      }
  }

  return (
    <div 
        className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4"
        onClick={onClose}
    >
      <div 
        className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border border-white/30 rounded-lg shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out scale-95 animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {item ? 'Editar Artículo' : 'Agregar Nuevo Artículo'}
            </h3>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-6">
            {error && <p className="text-red-500 text-sm mb-4 bg-red-100/50 dark:bg-red-900/50 p-3 rounded-md">{error}</p>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Nombre del Artículo
                    </label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                        required
                    />
                </div>
                 <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Cantidad
                    </label>
                    <input
                        type="number"
                        name="quantity"
                        id="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        min="0"
                        placeholder="0"
                        className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                        required
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="cost" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Costo Unitario (Opcional)
                    </label>
                    <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">$</span>
                        <input
                            type="number"
                            name="cost"
                            id="cost"
                            value={formData.cost}
                            onChange={handleChange}
                            placeholder="0.00"
                            min="0"
                            step="0.01"
                            className="w-full pl-7 pr-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="warehouseId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Bodega
                    </label>
                    <select
                        name="warehouseId"
                        id="warehouseId"
                        value={formData.warehouseId}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                        required
                    >
                        <option value="" disabled>Selecciona una bodega</option>
                        {warehouses.map(w => (
                        <option key={w.id} value={w.id}>{w.name}</option>
                        ))}
                    </select>
                </div>
            </div>
           
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Descripción
              </label>
               <div className="relative">
                 <textarea
                    name="description"
                    id="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80 pr-10"
                />
                <button
                    type="button"
                    onClick={handleGenerateDescription}
                    disabled={isGenerating}
                    className="absolute top-2 right-2 p-1.5 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200/50 dark:hover:bg-gray-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Generar descripción con IA"
                >
                    {isGenerating ? (
                         <div className="w-5 h-5 border-2 border-venpro-primary border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <SparklesIcon />
                    )}
                </button>
               </div>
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
              Guardar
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

export default ItemFormModal;