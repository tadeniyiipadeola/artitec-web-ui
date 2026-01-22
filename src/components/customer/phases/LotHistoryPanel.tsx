'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Clock, ArrowRight } from 'lucide-react';
import { phasesService } from '@/services/api/phases.service';
import { LotHistory, LotStatus } from '@/types/phases';

interface LotHistoryPanelProps {
  communityId: string | number;
  phaseId: string | number;
  lotId: number;
}

export function LotHistoryPanel({ communityId, phaseId, lotId }: LotHistoryPanelProps) {
  const { data: history, isLoading } = useQuery<LotHistory[]>({
    queryKey: ['lot-history', communityId, phaseId, lotId],
    queryFn: () => phasesService.getLotHistory(communityId, phaseId, lotId),
  });

  const formatStatus = (status: LotStatus): string => {
    return status.replace('_', ' ').toUpperCase();
  };

  const formatDate = (date: string): string => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: LotStatus): string => {
    switch (status) {
      case 'available':
        return 'text-green-700';
      case 'reserved':
        return 'text-yellow-700';
      case 'sold':
        return 'text-blue-700';
      case 'unavailable':
        return 'text-gray-700';
      case 'on_hold':
        return 'text-orange-700';
      default:
        return 'text-gray-700';
    }
  };

  if (isLoading) {
    return (
      <div className="border-t pt-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-artitec-gold" />
          Status History
        </h3>
        <div className="text-sm text-gray-500 py-4 text-center">Loading history...</div>
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div className="border-t pt-4">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          <Clock className="h-5 w-5 mr-2 text-artitec-gold" />
          Status History
        </h3>
        <div className="text-sm text-gray-500 py-4 text-center">No history available</div>
      </div>
    );
  }

  return (
    <div className="border-t pt-4">
      <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
        <Clock className="h-5 w-5 mr-2 text-artitec-gold" />
        Status History
      </h3>
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {history.map((record) => (
          <div key={record.id} className="bg-gray-50 rounded-lg p-3 text-sm">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                {/* Status Change */}
                <div className="font-medium text-gray-900 flex items-center gap-2">
                  {record.old_status ? (
                    <>
                      <span className={`capitalize ${getStatusColor(record.old_status)}`}>
                        {formatStatus(record.old_status)}
                      </span>
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                      <span className={`capitalize ${getStatusColor(record.new_status)}`}>
                        {formatStatus(record.new_status)}
                      </span>
                    </>
                  ) : (
                    <span className={`capitalize ${getStatusColor(record.new_status)}`}>
                      Created as {formatStatus(record.new_status)}
                    </span>
                  )}
                </div>

                {/* Changed By */}
                {record.changed_by && (
                  <p className="text-xs text-gray-600 mt-1">by {record.changed_by}</p>
                )}

                {/* Change Reason/Notes */}
                {record.change_reason && (
                  <p className="text-xs text-gray-700 mt-1 italic">"{record.change_reason}"</p>
                )}
              </div>

              {/* Timestamp */}
              <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                {formatDate(record.changed_at)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
