export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  cost?: number; // Added
  warehouseId: string;
}

// New interface for planned items
export interface PlannedItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  cost?: number;
  targetDate: string; // YYYY-MM-DD format
  warehouseId: string;
}

export interface Warehouse {
  id: string;
  name: string;
}

export type HistoryType = 'added' | 'edited' | 'deleted' | 'withdrawn' | 'planned'; // Added 'planned'

export interface HistoryEntry {
    id:string;
    type: HistoryType;
    itemName: string;
    warehouseName: string;
    timestamp: Date;
    quantityChange: number;
}

export type SortOrder = 'asc' | 'desc' | 'none';

export interface ExportOptions {
    generatedBy: string;
    clientProject: string;
    notes: string;
}
