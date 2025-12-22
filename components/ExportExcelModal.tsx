import React, { useState } from 'react';
import { ExportOptions } from '../types';

interface ExportExcelModalProps {
  onClose: () => void;
  onConfirm: (options: ExportOptions) => void;
}

const ExportExcelModal: React.FC<ExportExcelModalProps> = ({ onClose, onConfirm }) => {
  const [options, setOptions] = useState<ExportOptions>({
    generatedBy: '',
    clientProject: '',
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOptions(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirm(options);
  };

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
            Opciones de Exportación
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Añada detalles al reporte de Excel.</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div>
                <label htmlFor="generatedBy" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Generado por (Opcional)
                </label>
                <input
                    type="text"
                    name="generatedBy"
                    id="generatedBy"
                    value={options.generatedBy}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                />
            </div>
            <div>
                <label htmlFor="clientProject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Cliente / Proyecto (Opcional)
                </label>
                <input
                    type="text"
                    name="clientProject"
                    id="clientProject"
                    value={options.clientProject}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
                />
            </div>
            <div>
                <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Notas Adicionales (Opcional)
                </label>
                <textarea
                    name="notes"
                    id="notes"
                    rows={3}
                    value={options.notes}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300/80 dark:border-gray-600/80 rounded-md shadow-sm focus:outline-none focus:ring-venpro-primary focus:border-venpro-primary bg-white/80 dark:bg-gray-700/80"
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
              className="px-4 py-2 bg-venpro-secondary border border-transparent rounded-md text-sm font-medium text-white hover:bg-venpro-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-venpro-secondary/50"
            >
              Exportar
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

export default ExportExcelModal;
