'use client';

import React, { useState } from 'react';
import {
  Square,
  CheckSquare,
  Edit2,
  Trash2,
  MapPin,
  DollarSign,
  Home,
  User,
  Calendar,
  X,
} from 'lucide-react';
import { Lot, LotStatus } from '@/types/phases';

interface LotsListProps {
  lots: Lot[];
  onEditLot: (lot: Lot) => void;
  onDeleteLot: (lotId: number) => void;
  onBatchStatusUpdate: (lotIds: number[]) => void;
  onBatchDelete: (lotIds: number[]) => void;
  isLoading?: boolean;
}

export function LotsList({
  lots,
  onEditLot,
  onDeleteLot,
  onBatchStatusUpdate,
  onBatchDelete,
  isLoading = false,
}: LotsListProps) {
  const [selectedLotIds, setSelectedLotIds] = useState<Set<number>>(new Set());

  // Multi-select handlers
  const handleCheckboxClick = (lotId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const newSelected = new Set(selectedLotIds);
    if (newSelected.has(lotId)) {
      newSelected.delete(lotId);
    } else {
      newSelected.add(lotId);
    }
    setSelectedLotIds(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedLotIds.size === lots.length) {
      setSelectedLotIds(new Set());
    } else {
      setSelectedLotIds(new Set(lots.map((lot) => lot.id!)));
    }
  };

  const handleClearSelection = () => {
    setSelectedLotIds(new Set());
  };

  const handleBatchStatusClick = () => {
    onBatchStatusUpdate(Array.from(selectedLotIds));
  };

  const handleBatchDeleteClick = () => {
    if (confirm(`Are you sure you want to delete ${selectedLotIds.size} lots?`)) {
      onBatchDelete(Array.from(selectedLotIds));
      setSelectedLotIds(new Set());
    }
  };

  // Individual lot handlers
  const handleEditClick = (lot: Lot, e: React.MouseEvent) => {
    e.stopPropagation();
    onEditLot(lot);
  };

  const handleDeleteClick = (lotId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this lot?')) {
      onDeleteLot(lotId);
    }
  };

  const handleCardClick = (lot: Lot) => {
    onEditLot(lot);
  };

  // Status badge color helper
  const getStatusColor = (status: LotStatus): string => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'sold':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'unavailable':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'on_hold':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatStatus = (status: LotStatus): string => {
    return status.replace('_', ' ').toUpperCase();
  };

  const formatPrice = (price: string | number): string => {
    if (typeof price === 'number') {
      return `$${price.toLocaleString()}`;
    }
    // Remove any existing formatting and reformat
    const numericPrice = parseFloat(price.replace(/[^0-9.-]+/g, ''));
    return isNaN(numericPrice) ? price : `$${numericPrice.toLocaleString()}`;
  };

  const formatDate = (date?: string): string => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Empty state
  if (!isLoading && lots.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <MapPin className="h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No lots found</h3>
        <p className="text-sm text-gray-500">
          Create lots manually or use auto-detect to get started.
        </p>
      </div>
    );
  }

  const allSelected = lots.length > 0 && selectedLotIds.size === lots.length;
  const someSelected = selectedLotIds.size > 0 && selectedLotIds.size < lots.length;

  return (
    <div className="h-full flex flex-col">
      {/* Header with select all */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <button
            onClick={handleSelectAll}
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
          >
            {allSelected ? (
              <CheckSquare className="h-5 w-5 text-artitec-gold" />
            ) : someSelected ? (
              <CheckSquare className="h-5 w-5 text-artitec-gold opacity-50" />
            ) : (
              <Square className="h-5 w-5" />
            )}
            <span>
              {allSelected
                ? 'Deselect All'
                : someSelected
                ? `${selectedLotIds.size} Selected`
                : 'Select All'}
            </span>
          </button>
        </div>
        <div className="text-sm text-gray-500">{lots.length} lots</div>
      </div>

      {/* Bulk actions toolbar */}
      {selectedLotIds.size > 0 && (
        <div className="mb-4 p-3 bg-artitec-gold-light border border-artitec-gold rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900">
              {selectedLotIds.size} lot{selectedLotIds.size > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleBatchStatusClick}
                className="px-3 py-1.5 text-sm font-medium text-white bg-artitec-gold hover:bg-artitec-gold-dark rounded-md transition-colors"
              >
                Update Status
              </button>
              <button
                onClick={handleBatchDeleteClick}
                className="px-3 py-1.5 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
              >
                Delete
              </button>
              <button
                onClick={handleClearSelection}
                className="p-1.5 text-gray-500 hover:text-gray-700 rounded-md transition-colors"
                title="Clear selection"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lots list */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-sm text-gray-500">Loading lots...</div>
          </div>
        ) : (
          lots.map((lot) => {
            const isSelected = selectedLotIds.has(lot.id!);
            return (
              <div
                key={lot.id}
                onClick={() => handleCardClick(lot)}
                className={`
                  relative p-4 bg-white border rounded-lg shadow-sm cursor-pointer
                  transition-all duration-200
                  ${
                    isSelected
                      ? 'border-artitec-gold ring-2 ring-artitec-gold ring-opacity-50'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                  }
                `}
              >
                {/* Checkbox */}
                <button
                  onClick={(e) => handleCheckboxClick(lot.id!, e)}
                  className="absolute top-3 left-3 p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  {isSelected ? (
                    <CheckSquare className="h-5 w-5 text-artitec-gold" />
                  ) : (
                    <Square className="h-5 w-5 text-gray-400" />
                  )}
                </button>

                {/* Content */}
                <div className="ml-8">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        Lot {lot.lotNumber || lot.number}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
                            lot.status
                          )}`}
                        >
                          {formatStatus(lot.status)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => handleEditClick(lot, e)}
                        className="p-1.5 text-gray-400 hover:text-artitec-gold hover:bg-gray-50 rounded transition-colors"
                        title="Edit lot"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => handleDeleteClick(lot.id!, e)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Delete lot"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div className="space-y-2 text-sm">
                    {/* Builder */}
                    <div className="flex items-center gap-2 text-gray-700">
                      <Home className="h-4 w-4 text-gray-400" />
                      <span className="font-medium">{lot.builder}</span>
                      {lot.model && (
                        <span className="text-gray-500">• {lot.model}</span>
                      )}
                    </div>

                    {/* Price and sqft */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <DollarSign className="h-4 w-4 text-gray-400" />
                        <span className="font-medium">{formatPrice(lot.price)}</span>
                      </div>
                      {lot.sqft && (
                        <span className="text-gray-500">{lot.sqft.toLocaleString()} sqft</span>
                      )}
                    </div>

                    {/* Property details */}
                    {(lot.bedrooms || lot.bathrooms || lot.stories || lot.garageSpaces) && (
                      <div className="flex items-center gap-3 text-gray-600 text-xs">
                        {lot.bedrooms && <span>{lot.bedrooms} bed</span>}
                        {lot.bathrooms && <span>{lot.bathrooms} bath</span>}
                        {lot.stories && <span>{lot.stories} story</span>}
                        {lot.garageSpaces && <span>{lot.garageSpaces} car</span>}
                      </div>
                    )}

                    {/* Move-in date */}
                    {lot.moveInDate && (
                      <div className="flex items-center gap-2 text-gray-600 text-xs">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>Move-in: {formatDate(lot.moveInDate)}</span>
                      </div>
                    )}

                    {/* Reserved/Sold date */}
                    {(lot.reservedDate || lot.soldDate) && (
                      <div className="flex items-center gap-2 text-gray-600 text-xs">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>
                          {lot.status === 'sold' && lot.soldDate
                            ? `Sold: ${formatDate(lot.soldDate)}`
                            : lot.status === 'reserved' && lot.reservedDate
                            ? `Reserved: ${formatDate(lot.reservedDate)}`
                            : ''}
                        </span>
                      </div>
                    )}

                    {/* Notes */}
                    {lot.notes && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-600 line-clamp-2">{lot.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
