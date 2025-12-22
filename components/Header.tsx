import React, { useState, useRef, useEffect } from 'react';
import { OptionsIcon } from './icons/OptionsIcon';

interface HeaderProps {
    onOpenManageWarehouses: () => void;
    onOpenPlannedItems: () => void;
    showInstallButton?: boolean;
    onInstallApp?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenManageWarehouses, onOpenPlannedItems, showInstallButton, onInstallApp }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleMenuClick = (action: () => void) => {
        action();
        setIsMenuOpen(false);
    }

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-3 md:px-8 flex justify-between items-center">
        <div className="text-center md:text-left flex-grow">
            <h1 className="text-3xl md:text-4xl font-bold text-venpro-primary dark:text-white">
                Venprolectri
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 italic">...más que una fusión, tú solución</p>
        </div>
        <div className="flex items-center gap-4">
            <p className="text-lg font-semibold text-gray-600 dark:text-gray-300 hidden md:block flex-shrink-0">Gestor de Inventario</p>
             <div className="relative" ref={menuRef}>
                <button 
                    onClick={() => setIsMenuOpen(prev => !prev)}
                    className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Opciones"
                >
                    <OptionsIcon />
                </button>
                {isMenuOpen && (
                    <div className="absolute top-full right-0 mt-2 w-56 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20 border border-gray-200 dark:border-gray-600">
                        {showInstallButton && (
                            <button
                                onClick={() => handleMenuClick(onInstallApp!)}
                                className="block w-full text-left px-4 py-2 text-sm text-venpro-primary dark:text-venpro-secondary font-bold hover:bg-gray-100 dark:hover:bg-gray-600 border-b border-gray-100 dark:border-gray-600"
                            >
                                📥 Descargar/Instalar App
                            </button>
                        )}
                        <button
                            onClick={() => handleMenuClick(onOpenPlannedItems)}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
                        >
                            Artículos Planificados
                        </button>
                        <button
                            onClick={() => handleMenuClick(onOpenManageWarehouses)}
                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600"
                        >
                            Gestionar Bodegas
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;