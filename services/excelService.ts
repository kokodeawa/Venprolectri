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
    const dateFormat = 'dd/mm/yyyy hh:mm';
    const noValueString = 'N/A';

    // Definición de Estilos
    const headerStyle = {
        fill: { fgColor: { rgb: "072F5F" } }, // Azul Venpro oscuro
        font: { color: { rgb: "FFFFFF" }, bold: true, sz: 12 },
        alignment: { horizontal: "center", vertical: "center" },
        border: { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }
    };

    const subHeaderStyle = {
        fill: { fgColor: { rgb: "25A2DC" } }, // Celeste Venpro (azul claro)
        font: { color: { rgb: "FFFFFF" }, bold: true },
        alignment: { horizontal: "left" }
    };

    const lightSkyBlueStyle = {
        fill: { fgColor: { rgb: "EBF5FB" } }, // Celeste clarito
        border: { bottom: { style: "thin", color: { rgb: "D6EAF8" } } }
    };

    const veryLightBlueStyle = {
        fill: { fgColor: { rgb: "D6EAF8" } }, // Azul más claro
        font: { bold: true }
    };

    const applyStyleToRange = (ws: any, range: string, style: any) => {
        const decodedRange = XLSX.utils.decode_range(range);
        for (let R = decodedRange.s.r; R <= decodedRange.e.r; ++R) {
            for (let C = decodedRange.s.c; C <= decodedRange.e.c; ++C) {
                const cell_ref = XLSX.utils.encode_cell({ r: R, c: C });
                if (!ws[cell_ref]) ws[cell_ref] = { t: 'z' };
                ws[cell_ref].s = style;
            }
        }
    };

    // --- 1. Hojas Individuales por Bodega ---
    warehouses.forEach(warehouse => {
        const warehouseItems = items.filter(i => i.warehouseId === warehouse.id);
        
        if (warehouseItems.length >= 0) {
            const data: any[][] = [
                [`INVENTARIO - ${warehouse.name.toUpperCase()}`],
                [`Exportado el: ${new Date().toLocaleString('es-ES')}`],
                [],
                ['ID', 'Artículo', 'Descripción', 'Cantidad', 'Costo Unitario', 'Valor Total']
            ];

            warehouseItems.forEach((item) => {
                const totalCost = item.cost != null ? item.cost * item.quantity : null;
                data.push([
                    item.id,
                    item.name,
                    item.description,
                    item.quantity,
                    item.cost != null ? { v: item.cost, t: 'n', z: currencyFormat } : noValueString,
                    totalCost != null ? { v: totalCost, t: 'n', z: currencyFormat } : noValueString
                ]);
            });

            const ws = XLSX.utils.aoa_to_sheet(data);
            
            // AutoFiltro para Inventario (Costo Unitario y Cantidad)
            if (data.length > 4) {
                ws['!autofilter'] = { ref: `A4:F${data.length}` };
            }
            
            ws["A1"].s = subHeaderStyle;
            applyStyleToRange(ws, "A4:F4", headerStyle);
            
            warehouseItems.forEach((_, idx) => {
                const rowIdx = idx + 5;
                applyStyleToRange(ws, `A${rowIdx}:F${rowIdx}`, lightSkyBlueStyle);
            });

            ws['!cols'] = [{ wch: 15 }, { wch: 35 }, { wch: 50 }, { wch: 12 }, { wch: 18 }, { wch: 18 }];
            XLSX.utils.book_append_sheet(workbook, ws, warehouse.name.substring(0, 30));
        }
    });

    // --- 2. Hoja de Retiros (Salidas) con Filtro por Fecha ---
    const withdrawals = history.filter(h => h.type === 'withdrawn' || h.type === 'deleted');
    if (withdrawals.length > 0) {
        const withdrawalData: any[][] = [
            ['REPORTE DE RETIROS Y SALIDAS'],
            [],
            ['Fecha', 'Artículo', 'Bodega', 'Cantidad Retirada', 'Tipo de Salida']
        ];

        withdrawals.forEach(entry => {
            withdrawalData.push([
                { v: entry.timestamp, t: 'd', z: dateFormat }, // Exportado como fecha real para filtros
                entry.itemName,
                entry.warehouseName,
                Math.abs(entry.quantityChange),
                entry.type === 'withdrawn' ? 'Retiro Estándar' : 'Eliminación/Merma'
            ]);
        });

        const wsWithdrawals = XLSX.utils.aoa_to_sheet(withdrawalData);
        
        // AutoFiltro para Retiros (Filtro por fecha disponible)
        wsWithdrawals['!autofilter'] = { ref: `A3:E${withdrawalData.length}` };

        wsWithdrawals["A1"].s = { font: { bold: true, sz: 14, color: { rgb: "FF0000" } } };
        applyStyleToRange(wsWithdrawals, "A3:E3", headerStyle);
        
        withdrawals.forEach((_, idx) => {
            const rowIdx = idx + 4;
            applyStyleToRange(wsWithdrawals, `A${rowIdx}:E${rowIdx}`, lightSkyBlueStyle);
        });

        wsWithdrawals['!cols'] = [{ wch: 20 }, { wch: 35 }, { wch: 25 }, { wch: 18 }, { wch: 20 }];
        XLSX.utils.book_append_sheet(workbook, wsWithdrawals, 'Retiros');
    }

    // --- 3. Hoja de Artículos Planificados ---
    if (plannedItems.length > 0) {
        const plannedData: any[][] = [
            ['LLEGADAS DE MATERIAL PLANIFICADAS'],
            [],
            ['Fecha Esperada', 'Artículo', 'Cantidad', 'Bodega Destino', 'Costo Est.']
        ];

        plannedItems.forEach(item => {
            plannedData.push([
                { v: new Date(item.targetDate), t: 'd', z: 'dd/mm/yyyy' }, // Fecha real
                item.name,
                item.quantity,
                warehouses.find(w => w.id === item.warehouseId)?.name || 'N/A',
                item.cost != null ? { v: item.cost, t: 'n', z: currencyFormat } : noValueString
            ]);
        });

        const wsPlanned = XLSX.utils.aoa_to_sheet(plannedData);
        
        // AutoFiltro para Planificados (Fecha y Precio)
        wsPlanned['!autofilter'] = { ref: `A3:E${plannedData.length}` };

        wsPlanned["A1"].s = subHeaderStyle;
        applyStyleToRange(wsPlanned, "A3:E3", headerStyle);
        
        plannedItems.forEach((_, idx) => {
            const rowIdx = idx + 4;
            applyStyleToRange(wsPlanned, `A${rowIdx}:E${rowIdx}`, lightSkyBlueStyle);
        });

        wsPlanned['!cols'] = [{ wch: 20 }, { wch: 35 }, { wch: 12 }, { wch: 25 }, { wch: 18 }];
        XLSX.utils.book_append_sheet(workbook, wsPlanned, 'Planificados');
    }

    // --- 4. Resumen General Consolidado ---
    const summaryData: any[][] = [
        ['RESUMEN GENERAL DE INVENTARIO'],
        [`Generado por: ${options.generatedBy || 'Sistema Venpro'}`],
        [`Proyecto: ${options.clientProject || 'General'}`],
        [],
        ['Bodega', 'Total Artículos', 'Stock Total', 'Valorización Total (USD)']
    ];

    let grandTotalItems = 0;
    let grandTotalStock = 0;
    let grandTotalValue = 0;

    warehouses.forEach(w => {
        const wItems = items.filter(i => i.warehouseId === w.id);
        const stock = wItems.reduce((acc, i) => acc + i.quantity, 0);
        const val = wItems.reduce((acc, i) => acc + (i.cost ? i.cost * i.quantity : 0), 0);
        
        summaryData.push([
            w.name,
            wItems.length,
            stock,
            { v: val, t: 'n', z: currencyFormat }
        ]);

        grandTotalItems += wItems.length;
        grandTotalStock += stock;
        grandTotalValue += val;
    });

    summaryData.push([]);
    summaryData.push([
        'TOTAL CONSOLIDADO',
        grandTotalItems,
        grandTotalStock,
        { v: grandTotalValue, t: 'n', z: currencyFormat }
    ]);

    if (options.notes) {
        summaryData.push([], ['Notas:', options.notes]);
    }

    const wsSummary = XLSX.utils.aoa_to_sheet(summaryData);
    
    wsSummary["A1"].s = { font: { bold: true, sz: 16, color: { rgb: "072F5F" } } };
    applyStyleToRange(wsSummary, "A5:E5", headerStyle);
    
    warehouses.forEach((_, idx) => {
        const rowIdx = idx + 6;
        applyStyleToRange(wsSummary, `A${rowIdx}:E${rowIdx}`, lightSkyBlueStyle);
    });

    const totalRowIdx = summaryData.length - (options.notes ? 2 : 0);
    applyStyleToRange(wsSummary, `A${totalRowIdx}:E${totalRowIdx}`, veryLightBlueStyle);

    wsSummary['!cols'] = [{ wch: 30 }, { wch: 20 }, { wch: 20 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(workbook, wsSummary, 'Resumen General');

    XLSX.writeFile(workbook, `${fileName}.xlsx`);
};