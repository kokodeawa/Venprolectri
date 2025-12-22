import React, { useState, useEffect, useMemo, useRef } from 'react';
import { InventoryItem, Warehouse, HistoryEntry, HistoryType, SortOrder, ExportOptions, PlannedItem } from './types';
import Header from './components/Header';
import InventoryTable from './components/InventoryTable';
import ItemFormModal from './components/ItemFormModal';
import ManageWarehousesModal from './components/ManageWarehousesModal';
import DeleteModal from './components/DeleteModal';
import WarehouseSelector from './components/WarehouseSelector';
import HistoryView from './components/HistoryView';
import BottomNavBar from './components/BottomNavBar';
import WithdrawModal from './components/WithdrawModal';
import DeleteWarehouseModal from './components/DeleteWarehouseModal';
import ExportExcelModal from './components/ExportExcelModal';
import PlannedItemsModal from './components/PlannedItemsModal';
import { PlusIcon } from './components/icons/PlusIcon';
import { DownloadIcon } from './components/icons/DownloadIcon';
import { HistoryIcon } from './components/icons/HistoryIcon';
import { exportToExcel } from './services/excelService';

// Mock initial data.
const initialWarehouses: Warehouse[] = [
  { id: 'w1', name: 'Bodega Principal' },
  { id: 'w2', name: 'Almacén Secundario' },
];

const initialItems: InventoryItem[] = [
  { id: '1', name: 'Contactor 3 Polos 220V', description: 'Contactor de potencia para control de motores.', quantity: 50, warehouseId: 'w1', cost: 25.50 },
  { id: '2', name: 'Breaker Termomagnético 20A', description: 'Interruptor automático para protección de circuitos.', quantity: 120, warehouseId: 'w1', cost: 8.75 },
  { id: '3', name: 'Cable THHN #12 AWG (Rollo 100m)', description: 'Cable de cobre para instalaciones eléctricas residenciales.', quantity: 30, warehouseId: 'w2', cost: 75.00 },
  { id: '4', name: 'Toma Corriente Doble Polarizado', description: 'Salida de pared estándar con polo a tierra.', quantity: 250, warehouseId: 'w1' },
];

type View = 'inventory' | 'history';

const App: React.FC = () => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [plannedItems, setPlannedItems] = useState<PlannedItem[]>([]);
  const [selectedWarehouseId, setSelectedWarehouseId] = useState<string | null>(null);

  const [activeView, setActiveView] = useState<View>('inventory');
  
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [isManageWarehousesModalOpen, setIsManageWarehousesModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteWarehouseModalOpen, setIsDeleteWarehouseModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isPlannedItemsModalOpen, setIsPlannedItemsModalOpen] = useState(false);

  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [withdrawingItem, setWithdrawingItem] = useState<InventoryItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<InventoryItem | null>(null);
  const [deletingWarehouse, setDeletingWarehouse] = useState<Warehouse | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('none');

  const [showFabs, setShowFabs] = useState(true);
  const lastScrollY = useRef(0);
  const dataLoaded = useRef(false);

  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('App instalada');
      }
      setDeferredPrompt(null);
    }
  };
  
  useEffect(() => {
    setWarehouses(initialWarehouses);
    setItems(initialItems);
    if (initialWarehouses.length > 0) {
      setSelectedWarehouseId(initialWarehouses[0].id);
    }
    dataLoaded.current = true;
  }, []);
  
  // Lógica de automatización para Artículos Planificados
  useEffect(() => {
    if (!dataLoaded.current || plannedItems.length === 0) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueItems = plannedItems.filter(p => {
        const target = new Date(p.targetDate);
        target.setHours(0, 0, 0, 0);
        return target <= today;
    });

    if (dueItems.length > 0) {
        setItems(prevItems => {
            let updatedItems = [...prevItems];
            let newHistoryEntries: HistoryEntry[] = [];

            dueItems.forEach(dueItem => {
                const existingItemIndex = updatedItems.findIndex(
                    i => i.name.toLowerCase() === dueItem.name.toLowerCase() && i.warehouseId === dueItem.warehouseId
                );
                const warehouseName = warehouses.find(w => w.id === dueItem.warehouseId)?.name || 'Desconocida';

                if (existingItemIndex > -1) {
                    updatedItems[existingItemIndex] = {
                        ...updatedItems[existingItemIndex],
                        quantity: updatedItems[existingItemIndex].quantity + dueItem.quantity,
                        cost: dueItem.cost ?? updatedItems[existingItemIndex].cost
                    };
                } else {
                    updatedItems.push({
                        id: `i-${Date.now()}-${Math.random()}`,
                        name: dueItem.name,
                        description: dueItem.description,
                        quantity: dueItem.quantity,
                        cost: dueItem.cost,
                        warehouseId: dueItem.warehouseId
                    });
                }

                newHistoryEntries.push({
                    id: `h-${Date.now()}-${dueItem.id}`,
                    type: 'planned',
                    itemName: dueItem.name,
                    warehouseName,
                    timestamp: new Date(),
                    quantityChange: dueItem.quantity
                });
            });

            setHistory(prevH => [...newHistoryEntries, ...prevH]);
            return updatedItems;
        });

        // Eliminar los artículos ya procesados de la lista de planificados
        setPlannedItems(prevPlanned => prevPlanned.filter(p => !dueItems.some(due => due.id === p.id)));
    }
  }, [plannedItems, warehouses]);


  useEffect(() => {
    const handleScroll = () => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
            setShowFabs(false);
        } else {
            setShowFabs(true);
        }
        lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addHistoryEntry = (type: HistoryType, item: InventoryItem, quantityChange: number) => {
    const warehouseName = warehouses.find(w => w.id === item.warehouseId)?.name || 'Desconocida';
    const newEntry: HistoryEntry = {
      id: Date.now().toString(),
      type,
      itemName: item.name,
      warehouseName,
      timestamp: new Date(),
      quantityChange,
    };
    setHistory(prev => [newEntry, ...prev]);
  };

  const handleOpenItemModal = (item: InventoryItem | null) => {
    setEditingItem(item);
    setIsItemModalOpen(true);
  };

  const handleCloseItemModal = () => {
    setEditingItem(null);
    setIsItemModalOpen(false);
  };

  const handleSaveItem = (item: InventoryItem) => {
    if (editingItem) {
      const oldItem = items.find(i => i.id === item.id);
      const quantityChange = item.quantity - (oldItem?.quantity ?? 0);
      addHistoryEntry('edited', item, quantityChange);
      setItems(items.map(i => (i.id === item.id ? item : i)));
    } else {
      const newItem = { ...item, id: Date.now().toString() };
      addHistoryEntry('added', newItem, newItem.quantity);
      setItems([...items, newItem]);
    }
    handleCloseItemModal();
  };

  const handleOpenDeleteModal = (item: InventoryItem) => {
    setDeletingItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeletingItem(null);
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = (item: InventoryItem, quantityToDelete: number) => {
    const newQuantity = item.quantity - quantityToDelete;
    if (newQuantity <= 0) {
      addHistoryEntry('deleted', { ...item, quantity: 0 }, -item.quantity);
      setItems(items.filter(i => i.id !== item.id));
    } else {
      const updatedItem = { ...item, quantity: newQuantity };
      setItems(items.map(i => i.id === item.id ? updatedItem : i));
      addHistoryEntry('deleted', updatedItem, -quantityToDelete);
    }
    handleCloseDeleteModal();
  };


  const handleOpenWithdrawModal = (item: InventoryItem) => {
    setWithdrawingItem(item);
    setIsWithdrawModalOpen(true);
  };

  const handleCloseWithdrawModal = () => {
    setWithdrawingItem(null);
    setIsWithdrawModalOpen(false);
  };

  const handleConfirmWithdraw = (item: InventoryItem, quantityToWithdraw: number) => {
    const updatedItem = { ...item, quantity: item.quantity - quantityToWithdraw };
    setItems(items.map(i => i.id === item.id ? updatedItem : i));
    addHistoryEntry('withdrawn', updatedItem, -quantityToWithdraw);
    handleCloseWithdrawModal();
  };

  const handleAddWarehouse = (name: string) => {
    const newWarehouse: Warehouse = { id: `w${Date.now()}`, name };
    setWarehouses([...warehouses, newWarehouse]);
    setSelectedWarehouseId(newWarehouse.id); 
  }
  
  const handleUpdateWarehouse = (id: string, newName: string) => {
    setWarehouses(warehouses.map(w => w.id === id ? { ...w, name: newName } : w));
  }

  const handleOpenDeleteWarehouseModal = (warehouse: Warehouse) => {
    setDeletingWarehouse(warehouse);
    setIsDeleteWarehouseModalOpen(true);
  };

  const handleCloseDeleteWarehouseModal = () => {
    setDeletingWarehouse(null);
    setIsDeleteWarehouseModalOpen(false);
  };

  const handleConfirmDeleteWarehouse = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.warehouseId !== id));
    const remainingWarehouses = warehouses.filter(w => w.id !== id);
    setWarehouses(remainingWarehouses);

    if (selectedWarehouseId === id) {
      setSelectedWarehouseId(remainingWarehouses.length > 0 ? remainingWarehouses[0].id : null);
    }
    
    handleCloseDeleteWarehouseModal();
    setIsManageWarehousesModalOpen(false);
  };

  const handleSavePlannedItem = (plannedItem: PlannedItem, isEditing: boolean) => {
    if (isEditing) {
        setPlannedItems(prev => prev.map(p => p.id === plannedItem.id ? plannedItem : p).sort((a,b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()));
    } else {
        setPlannedItems(prev => [...prev, { ...plannedItem, id: `p${Date.now()}` }].sort((a,b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()));
    }
  };

  const handleDeletePlannedItem = (id: string) => {
      setPlannedItems(prev => prev.filter(p => p.id !== id));
  };
  
  const selectedWarehouse = warehouses.find(w => w.id === selectedWarehouseId);

  const filteredItems = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const baseItems = items
      .filter(item => item.warehouseId === selectedWarehouseId)
      .filter(item => {
          const matchesName = item.name.toLowerCase().includes(lowerSearch);
          const matchesDesc = item.description.toLowerCase().includes(lowerSearch);
          const matchesCost = item.cost?.toString().includes(searchTerm);
          return matchesName || matchesDesc || matchesCost;
      });
    
    if (sortOrder === 'asc') {
        return [...baseItems].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortOrder === 'desc') {
        return [...baseItems].sort((a, b) => b.name.localeCompare(a.name));
    }
    return baseItems;
  }, [items, selectedWarehouseId, searchTerm, sortOrder]);
  
  const handleExport = () => {
    if (items.length > 0 || history.length > 0 || plannedItems.length > 0) {
      setIsExportModalOpen(true);
    }
  };

  const handleConfirmExport = (options: ExportOptions) => {
    exportToExcel(
        items, // Pasar todos los items para el resumen general
        warehouses,
        history,
        plannedItems,
        `Reporte_Venprolectri_${new Date().toISOString().split('T')[0]}`,
        options
    );
    setIsExportModalOpen(false);
  }

  const handleSort = () => {
    if (sortOrder === 'none') setSortOrder('asc');
    else if (sortOrder === 'asc') setSortOrder('desc');
    else setSortOrder('none');
  };

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 font-sans pb-20 md:pb-0">
      <Header 
        onOpenManageWarehouses={() => setIsManageWarehousesModalOpen(true)}
        onOpenPlannedItems={() => setIsPlannedItemsModalOpen(true)}
        showInstallButton={!!deferredPrompt}
        onInstallApp={handleInstallApp}
      />
      <main className="container mx-auto p-4 md:p-8">
        
        {activeView === 'inventory' ? (
            <>
                <WarehouseSelector 
                    warehouses={warehouses}
                    selectedWarehouseId={selectedWarehouseId}
                    onSelectWarehouse={setSelectedWarehouseId}
                />

                <div className="mt-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl shadow-lg rounded-xl overflow-hidden border border-white/30">
                <div className="p-6 border-b border-gray-200/50 dark:border-gray-700/50">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Inventario: <span className="text-venpro-secondary">{selectedWarehouse?.name}</span>
                    </h2>
                    <input
                        type="text"
                        placeholder="Buscar por nombre, desc. o precio..."
                        className="w-full md:w-64 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white/70 dark:bg-gray-700/70 focus:outline-none focus:ring-2 focus:ring-venpro-primary"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    </div>
                </div>

                <div className="p-4 md:p-0">
                    {filteredItems.length > 0 ? (
                        <InventoryTable
                        items={filteredItems}
                        sortOrder={sortOrder}
                        onSort={handleSort}
                        onEdit={item => handleOpenItemModal(item)}
                        onWithdraw={handleOpenWithdrawModal}
                        onDelete={handleOpenDeleteModal}
                        />
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-500 dark:text-gray-400">No hay artículos que coincidan con la búsqueda.</p>
                            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">Prueba con otros términos o agrega un nuevo artículo.</p>
                        </div>
                    )}
                </div>
                </div>
            </>
        ) : (
            <HistoryView history={history} />
        )}
        
        {isItemModalOpen && (
          <ItemFormModal
            item={editingItem}
            warehouses={warehouses}
            selectedWarehouseId={selectedWarehouseId}
            onClose={handleCloseItemModal}
            onSave={handleSaveItem}
          />
        )}

        {isManageWarehousesModalOpen && (
          <ManageWarehousesModal
            warehouses={warehouses}
            onClose={() => setIsManageWarehousesModalOpen(false)}
            onAddWarehouse={handleAddWarehouse}
            onUpdateWarehouse={handleUpdateWarehouse}
            onDeleteWarehouse={handleOpenDeleteWarehouseModal}
          />
        )}
        
        {isWithdrawModalOpen && withdrawingItem && (
            <WithdrawModal
                item={withdrawingItem}
                onClose={handleCloseWithdrawModal}
                onConfirm={handleConfirmWithdraw}
            />
        )}
        
        {isDeleteModalOpen && deletingItem && (
            <DeleteModal
                item={deletingItem}
                onClose={handleCloseDeleteModal}
                onConfirm={handleConfirmDelete}
            />
        )}

        {isDeleteWarehouseModalOpen && deletingWarehouse && (
            <DeleteWarehouseModal
                warehouse={deletingWarehouse}
                onClose={handleCloseDeleteWarehouseModal}
                onConfirm={handleConfirmDeleteWarehouse}
            />
        )}

        {isExportModalOpen && (
            <ExportExcelModal
                onClose={() => setIsExportModalOpen(false)}
                onConfirm={handleConfirmExport}
            />
        )}

        {isPlannedItemsModalOpen && (
            <PlannedItemsModal
                plannedItems={plannedItems}
                warehouses={warehouses}
                onClose={() => setIsPlannedItemsModalOpen(false)}
                onSave={handleSavePlannedItem}
                onDelete={handleDeletePlannedItem}
            />
        )}

      </main>
      
      <BottomNavBar activeView={activeView} onViewChange={setActiveView} />

      <div className={`fixed right-6 flex flex-col items-center gap-4 z-40 transition-all duration-300 ${activeView === 'inventory' ? 'bottom-24 md:bottom-6' : 'hidden md:flex md:bottom-6'} ${showFabs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'}`}>
        
        <button
          onClick={() => setActiveView(prev => prev === 'inventory' ? 'history' : 'inventory')}
          className="hidden md:block bg-gray-600 hover:bg-gray-700 text-white font-bold p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-gray-500/50"
          aria-label={activeView === 'inventory' ? "Ver historial" : "Ver inventario"}
        >
          <HistoryIcon />
        </button>

        {activeView === 'inventory' && (
            <>
                <button
                onClick={handleExport}
                className="bg-venpro-secondary hover:bg-venpro-secondary/90 text-white font-bold p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-venpro-secondary/50"
                aria-label="Exportar a Excel"
                >
                <DownloadIcon />
                </button>
                <button
                onClick={() => handleOpenItemModal(null)}
                className="bg-venpro-primary hover:bg-venpro-primary/90 text-white font-bold p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-venpro-primary/50"
                aria-label="Agregar nuevo artículo"
                disabled={!selectedWarehouseId}
                >
                <PlusIcon />
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default App;