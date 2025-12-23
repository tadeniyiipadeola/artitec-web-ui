'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { phasesService } from '@/services/api/phases.service';
import { LotStatus } from '@/types/phases';

interface BatchStatusModalProps {
  lotNumbers: number[];
  onClose: () => void;
  communityId: string | number;
  phaseId: string | number;
}

const STATUS_OPTIONS: { value: LotStatus; label: string; description: string }[] = [
  { value: 'available', label: 'Available', description: 'Mark as open for sale' },
  { value: 'reserved', label: 'Reserved', description: 'Hold for customer(s)' },
  { value: 'sold', label: 'Sold', description: 'Mark as sold' },
  { value: 'unavailable', label: 'Unavailable', description: 'Not available for sale' },
  { value: 'on_hold', label: 'On Hold', description: 'Temporarily on hold' },
];

export function BatchStatusModal({
  lotNumbers,
  onClose,
  communityId,
  phaseId,
}: BatchStatusModalProps) {
  const queryClient = useQueryClient();
  const [selectedStatus, setSelectedStatus] = useState<LotStatus>('available');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  const batchUpdateMutation = useMutation({
    mutationFn: async (data: { status: LotStatus; notes?: string }) => {
      // Build updates array for each lot
      const updates = lotNumbers.map((lotNumber) => ({
        lotNumber,
        status: data.status,
      }));

      return await phasesService.bulkUpdateLotStatus(communityId, phaseId, updates);
    },
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, phaseId] });
      queryClient.invalidateQueries({ queryKey: ['phase', communityId, phaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });

      onClose();
    },
    onError: (error: any) => {
      console.error('Batch update error:', error);
      alert(`Error updating lots: ${error.message || 'Unknown error'}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const statusUpdate = {
      status: selectedStatus,
      notes: notes || `Batch status update for ${lotNumbers.length} lots`,
    };

    batchUpdateMutation.mutate(statusUpdate);
  };

  const requiresCustomerName = selectedStatus === 'reserved' || selectedStatus === 'sold';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="bg-white border-b-2 border-artitec-gold px-6 py-4 flex justify-between items-center rounded-t-lg">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Batch Status Update</h2>
            <p className="text-sm text-gray-600 mt-1">
              Updating {lotNumbers.length} lot{lotNumbers.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Status Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Status</label>
            <div className="space-y-2">
              {STATUS_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`
                    flex items-center space-x-3 p-3 rounded-lg border-2 cursor-pointer transition-all
                    ${
                      selectedStatus === option.value
                        ? 'border-artitec-gold bg-artitec-gold-light'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="status"
                    value={option.value}
                    checked={selectedStatus === option.value}
                    onChange={(e) => setSelectedStatus(e.target.value as LotStatus)}
                    className="text-artitec-gold focus:ring-artitec-gold"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{option.label}</p>
                    <p className="text-sm text-gray-600">{option.description}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Customer Name (conditional) */}
          {requiresCustomerName && (
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                {selectedStatus === 'reserved' ? 'Reserved By' : 'Sold To'}
              </label>
              <input
                type="text"
                id="customerName"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
                placeholder="Customer name (optional)"
              />
              <p className="mt-1 text-xs text-gray-500">
                Leave empty if different customers for each lot
              </p>
            </div>
          )}

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              placeholder="Add notes about this batch update..."
            />
          </div>

          {/* Error Display */}
          {batchUpdateMutation.isError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              Error updating status: {(batchUpdateMutation.error as Error).message}
            </div>
          )}

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={batchUpdateMutation.isPending}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-artitec-gold disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={batchUpdateMutation.isPending}
              className="flex-1 px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-artitec-gold hover:bg-artitec-gold-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-artitec-gold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {batchUpdateMutation.isPending
                ? 'Updating...'
                : `Update ${lotNumbers.length} Lot${lotNumbers.length > 1 ? 's' : ''}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
