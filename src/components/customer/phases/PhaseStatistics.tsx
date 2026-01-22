'use client';

import React from 'react';
import { Package, CheckCircle, Clock, DollarSign, Home } from 'lucide-react';
import { Phase, Lot } from '@/types/phases';

interface PhaseStatisticsProps {
  phase: Phase;
  lots: Lot[];
}

export function PhaseStatistics({ phase, lots }: PhaseStatisticsProps) {
  // Calculate statistics from lots
  const totalLots = lots.length;
  const available = lots.filter((lot) => lot.status === 'available').length;
  const reserved = lots.filter((lot) => lot.status === 'reserved').length;
  const sold = lots.filter((lot) => lot.status === 'sold').length;
  const unavailable = lots.filter((lot) => lot.status === 'unavailable').length;
  const onHold = lots.filter((lot) => lot.status === 'on_hold').length;

  // Calculate total value
  const totalValue = lots.reduce((sum, lot) => {
    const price = typeof lot.price === 'string'
      ? parseFloat(lot.price.replace(/[^0-9.-]+/g, ''))
      : lot.price_numeric || 0;
    return sum + (isNaN(price) ? 0 : price);
  }, 0);

  const soldValue = lots
    .filter((lot) => lot.status === 'sold')
    .reduce((sum, lot) => {
      const price = typeof lot.price === 'string'
        ? parseFloat(lot.price.replace(/[^0-9.-]+/g, ''))
        : lot.price_numeric || 0;
      return sum + (isNaN(price) ? 0 : price);
    }, 0);

  const averagePrice = totalLots > 0 ? totalValue / totalLots : 0;

  const formatCurrency = (value: number): string => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(2)}M`;
    }
    return `$${value.toLocaleString()}`;
  };

  const formatPercentage = (value: number, total: number): string => {
    if (total === 0) return '0%';
    return `${Math.round((value / total) * 100)}%`;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {/* Total Lots */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-gray-600">Total Lots</p>
          <Package className="h-5 w-5 text-gray-400" />
        </div>
        <p className="text-2xl font-bold text-gray-900">{totalLots}</p>
      </div>

      {/* Available */}
      <div className="bg-green-50 rounded-lg p-4 shadow-sm border border-green-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-green-700">Available</p>
          <Home className="h-5 w-5 text-green-500" />
        </div>
        <p className="text-2xl font-bold text-green-900">{available}</p>
        <p className="text-xs text-green-600 mt-1">{formatPercentage(available, totalLots)}</p>
      </div>

      {/* Reserved */}
      <div className="bg-yellow-50 rounded-lg p-4 shadow-sm border border-yellow-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-yellow-700">Reserved</p>
          <Clock className="h-5 w-5 text-yellow-500" />
        </div>
        <p className="text-2xl font-bold text-yellow-900">{reserved}</p>
        <p className="text-xs text-yellow-600 mt-1">{formatPercentage(reserved, totalLots)}</p>
      </div>

      {/* Sold */}
      <div className="bg-blue-50 rounded-lg p-4 shadow-sm border border-blue-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-blue-700">Sold</p>
          <CheckCircle className="h-5 w-5 text-blue-500" />
        </div>
        <p className="text-2xl font-bold text-blue-900">{sold}</p>
        <p className="text-xs text-blue-600 mt-1">{formatPercentage(sold, totalLots)}</p>
      </div>

      {/* Average Price */}
      <div className="bg-purple-50 rounded-lg p-4 shadow-sm border border-purple-200">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-purple-700">Avg Price</p>
          <DollarSign className="h-5 w-5 text-purple-500" />
        </div>
        <p className="text-xl font-bold text-purple-900">{formatCurrency(averagePrice)}</p>
      </div>

      {/* Total Value */}
      <div className="bg-artitec-gold-light rounded-lg p-4 shadow-sm border border-artitec-gold">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-artitec-bronze">Total Value</p>
          <DollarSign className="h-5 w-5 text-artitec-gold" />
        </div>
        <p className="text-xl font-bold text-artitec-bronze">{formatCurrency(totalValue)}</p>
        <p className="text-xs text-artitec-bronze/70 mt-1">
          Sold: {formatCurrency(soldValue)}
        </p>
      </div>

      {/* Additional statuses (if any exist) */}
      {unavailable > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-700">Unavailable</p>
          </div>
          <p className="text-2xl font-bold text-gray-900">{unavailable}</p>
          <p className="text-xs text-gray-600 mt-1">{formatPercentage(unavailable, totalLots)}</p>
        </div>
      )}

      {onHold > 0 && (
        <div className="bg-orange-50 rounded-lg p-4 shadow-sm border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-orange-700">On Hold</p>
          </div>
          <p className="text-2xl font-bold text-orange-900">{onHold}</p>
          <p className="text-xs text-orange-600 mt-1">{formatPercentage(onHold, totalLots)}</p>
        </div>
      )}
    </div>
  );
}
