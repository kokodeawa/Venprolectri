import { InventoryItem, Warehouse, ExportOptions, HistoryEntry, PlannedItem } from '../types';

declare const XLSX: any;

export const exportToExcel = (
    items: InventoryItem[], 
    warehouses: Warehouse[],
    history: HistoryEntry[],
    plannedItems: PlannedItem[],
    fileName: string, 
    options: ExportOptions
): void => {
    const workbook = XLSX.utils.book_new();
    const currencyFormat = '"$"#,##0.00';
    const noValueString = 'Sin valor asignado';

    // --- 1. Create Inventory Sheet ---
    const createInventorySheet = () => {
        // Report Header
        const reportHeader = [
            ["Reporte de Inventario"],
            [`Fecha de Exportación: ${new Date().toLocaleString('es-ES')}`],
        ];
        if (options.generatedBy) reportHeader.push([`Generado por: ${options.generatedBy}`]);
        if (options.clientProject) reportHeader.push([`Cliente/Proyecto: ${options.clientProject}`]);
        if (options.notes) reportHeader.push([`Notas: ${options.notes}`]);
        
        // Table Header
        const tableHeader = ['ID Artículo', 'Nombre', 'Descripción', 'Cantidad', 'Costo Unitario (USD)', 'Costo Total (USD)', 'Bodega'];

        // Table Body
        const tableBody = items.map(item => {
            const cost = item.cost;
            const totalCost = cost != null ? cost * item.quantity : null;
            return [
                item.id,
                item.name,
                item.description,
                item.quantity,
                cost != null ? { v: cost, t: 'n', z: currencyFormat } : noValueString,
                totalCost != null ? { v: totalCost, t: 'n', z: currencyFormat } : noValueString,
                warehouses.find(w => w.id === item.warehouseId)?.name || 'N/A',
            ];
        });

        // Summary
        const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
        const totalValue = items.reduce((sum, item) => sum + (item.cost != null ? item.cost * item.quantity : 0), 0);
        const summaryRow = ["", "", "Totales:", totalQuantity, "", { v: totalValue, t: 'n', z: currencyFormat }];

        // Combine all parts
        const finalSheetData = [
            ...reportHeader,
            [], // Blank row
            tableHeader,
            ...tableBody,
            summaryRow
        ];

        const worksheet = XLSX.utils.aoa_to_sheet(finalSheetData);
        
        // Formatting and Merges
        worksheet['!cols'] = [ { wch: 25 }, { wch: 40 }, { wch: 60 }, { wch: 15 }, { wch: 20 }, { wch: 20 }, { wch: 30 } ];
        if (!worksheet['!merges']) worksheet['!merges'] = [];
        worksheet['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 6 } }); // Merge report title

        XLSX.utils.book_append_sheet(workbook, worksheet, 'Inventario');
    };

    // --- 2. Create History Sheet ---
    const createHistorySheet = () => {
        const historyData = history.map(entry => ({
            'Fecha': entry.timestamp.toLocaleString('es-ES'),
            'Tipo': entry.type.charAt(0).toUpperCase() + entry.type.slice(1),
            'Artículo': entry.itemName,
            'Bodega': entry.warehouseName,
            'Cambio Cantidad': entry.quantityChange,
        }));

        const worksheet = XLSX.utils.json_to_sheet(historyData, { header: ['Fecha', 'Tipo', 'Artículo', 'Bodega', 'Cambio Cantidad'] });
        worksheet['!cols'] = [ { wch: 25 }, { wch: 15 }, { wch: 40 }, { wch: 30 }, { wch: 20 } ];
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Historial');
    };

    // --- 3. Create Planned Items Sheet ---
    const createPlannedItemsSheet = () => {
        const tableHeader = ['Fecha de Llegada', 'Nombre', 'Descripción', 'Cantidad', 'Costo Unitario (USD)', 'Bodega Destino'];

        const tableBody = plannedItems.map(item => [
            item.targetDate,
            item.name,
            item.description,
            item.quantity,
            item.cost != null ? { v: item.cost, t: 'n', z: currencyFormat } : noValueString,
            warehouses.find(w => w.id === item.warehouseId)?.name || 'N/A',
        ]);

        const finalSheetData = [tableHeader, ...tableBody];
        const worksheet = XLSX.utils.aoa_to_sheet(finalSheetData);
        worksheet['!cols'] = [ { wch: 20 }, { wch: 40 }, { wch: 60 }, { wch: 15 }, { wch: 20 }, { wch: 30 } ];
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Planificados');
    };

    if (items.length > 0) createInventorySheet();
    if (history.length > 0) createHistorySheet();
    if (plannedItems.length > 0) createPlannedItemsSheet();

    // Only write the file if at least one sheet was created
    if (workbook.SheetNames.length > 0) {
        XLSX.writeFile(workbook, `${fileName}.xlsx`);
    } else {
        alert("No hay datos para exportar.");
    }
};