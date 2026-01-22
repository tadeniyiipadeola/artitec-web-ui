'use client';

import React, { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';
import { LotStatus } from '@/types/phases';

export interface FilterParams {
  status?: LotStatus;
  lotNumber?: string;
  builder?: string;
  priceMin?: number;
  priceMax?: number;
  sqftMin?: number;
  sqftMax?: number;
  bedrooms?: number;
  bathrooms?: number;
}

interface FilterPanelProps {
  filters: FilterParams;
  onFiltersChange: (filters: FilterParams) => void;
  onClearFilters: () => void;
  builders?: string[]; // List of available builders for dropdown
}

export function FilterPanel({
  filters,
  onFiltersChange,
  onClearFilters,
  builders = [],
}: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = Object.values(filters).some((value) => value !== undefined && value !== '');
  const activeFilterCount = Object.values(filters).filter(
    (value) => value !== undefined && value !== ''
  ).length;

  return (
    <div className="bg-white shadow rounded-lg mb-4">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors rounded-lg"
      >
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-artitec-gold" />
          <span className="font-semibold text-gray-900">Filters</span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 bg-artitec-gold text-white text-xs rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-gray-400" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-400" />
        )}
      </button>

      {/* Filter Controls */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.status || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    status: (e.target.value as LotStatus) || undefined,
                  })
                }
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              >
                <option value="">All Statuses</option>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
                <option value="unavailable">Unavailable</option>
                <option value="on_hold">On Hold</option>
              </select>
            </div>

            {/* Lot Number Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lot Number</label>
              <input
                type="text"
                value={filters.lotNumber || ''}
                onChange={(e) =>
                  onFiltersChange({ ...filters, lotNumber: e.target.value || undefined })
                }
                placeholder="Search lot number..."
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              />
            </div>

            {/* Builder Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Builder</label>
              {builders.length > 0 ? (
                <select
                  value={filters.builder || ''}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, builder: e.target.value || undefined })
                  }
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
                >
                  <option value="">All Builders</option>
                  {builders.map((builder) => (
                    <option key={builder} value={builder}>
                      {builder}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={filters.builder || ''}
                  onChange={(e) =>
                    onFiltersChange({ ...filters, builder: e.target.value || undefined })
                  }
                  placeholder="Search builder..."
                  className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
                />
              )}
            </div>

            {/* Price Min */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
              <input
                type="number"
                value={filters.priceMin || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    priceMin: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="$0"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              />
            </div>

            {/* Price Max */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
              <input
                type="number"
                value={filters.priceMax || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    priceMax: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="$999,999"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              />
            </div>

            {/* Square Footage Min */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Min Sq Ft</label>
              <input
                type="number"
                value={filters.sqftMin || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    sqftMin: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="0"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              />
            </div>

            {/* Square Footage Max */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Max Sq Ft</label>
              <input
                type="number"
                value={filters.sqftMax || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    sqftMax: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="99999"
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              />
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
              <select
                value={filters.bedrooms || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    bedrooms: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              >
                <option value="">Any</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5+</option>
              </select>
            </div>

            {/* Bathrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
              <select
                value={filters.bathrooms || ''}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    bathrooms: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-artitec-gold focus:ring-artitec-gold sm:text-sm px-3 py-2 border"
              >
                <option value="">Any</option>
                <option value="1">1</option>
                <option value="1.5">1.5</option>
                <option value="2">2</option>
                <option value="2.5">2.5</option>
                <option value="3">3</option>
                <option value="3.5">3.5</option>
                <option value="4">4+</option>
              </select>
            </div>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="flex justify-end pt-2">
              <button
                onClick={onClearFilters}
                className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-artitec-gold transition-colors"
              >
                <X className="h-4 w-4 mr-2" />
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
