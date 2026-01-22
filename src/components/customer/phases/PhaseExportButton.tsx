'use client';

import React, { useState } from 'react';
import { Download, FileJson, FileSpreadsheet, ChevronDown } from 'lucide-react';
import { Phase, Lot } from '@/types/phases';

interface PhaseExportButtonProps {
  phase: Phase;
  lots: Lot[];
}

export function PhaseExportButton({ phase, lots }: PhaseExportButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const exportToJSON = () => {
    const exportData = {
      phase: {
        id: phase.id,
        name: phase.name,
        description: phase.description,
        status: phase.status,
        totalLots: phase.totalLots || phase.total_lots,
        available: phase.available,
        reserved: phase.reserved,
        sold: phase.sold,
      },
      lots: lots.map((lot) => ({
        id: lot.id,
        number: lot.number,
        lotNumber: lot.lotNumber,
        builder: lot.builder,
        model: lot.model,
        status: lot.status,
        price: lot.price,
        sqft: lot.sqft,
        bedrooms: lot.bedrooms,
        bathrooms: lot.bathrooms,
        stories: lot.stories,
        garageSpaces: lot.garageSpaces,
        moveInDate: lot.moveInDate,
        notes: lot.notes,
      })),
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    downloadFile(blob, `phase-${phase.id}-${phase.name}-export.json`);
  };

  const exportToCSV = () => {
    const headers = [
      'Lot Number',
      'Builder',
      'Model',
      'Status',
      'Price',
      'Sq Ft',
      'Bedrooms',
      'Bathrooms',
      'Stories',
      'Garage',
      'Move-In Date',
      'Notes',
    ];

    const rows = lots.map((lot) => [
      lot.lotNumber || lot.number,
      lot.builder || '',
      lot.model || '',
      lot.status || '',
      lot.price || '',
      lot.sqft || '',
      lot.bedrooms || '',
      lot.bathrooms || '',
      lot.stories || '',
      lot.garageSpaces || '',
      lot.moveInDate || '',
      lot.notes || '',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, `phase-${phase.id}-${phase.name}-lots.csv`);
  };

  const downloadFile = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-artitec-gold transition-colors"
      >
        <Download className="h-4 w-4 mr-2" />
        Export
        <ChevronDown className="h-4 w-4 ml-1" />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown menu */}
          <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
            <div className="py-1" role="menu">
              <button
                onClick={exportToJSON}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center"
                role="menuitem"
              >
                <FileJson className="h-4 w-4 mr-3 text-blue-500" />
                <div>
                  <div className="font-medium">Export as JSON</div>
                  <div className="text-xs text-gray-500">Full phase data</div>
                </div>
              </button>

              <button
                onClick={exportToCSV}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 flex items-center"
                role="menuitem"
              >
                <FileSpreadsheet className="h-4 w-4 mr-3 text-green-500" />
                <div>
                  <div className="font-medium">Export as CSV</div>
                  <div className="text-xs text-gray-500">Lots table</div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
