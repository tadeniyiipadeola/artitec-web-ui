'use client';

import { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, LayoutGrid, List } from 'lucide-react';
import { LotCard, type Lot } from './LotCard';

interface LotsGridProps {
  lots: Lot[];
  onLotClick?: (lot: Lot) => void;
}

export function LotsGrid({ lots, onLotClick }: LotsGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Filter lots based on search
  const filteredLots = lots.filter((lot) =>
    lot.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lot.mls?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredLots.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentLots = filteredLots.slice(startIndex, endIndex);

  return (
    <>
      {/* Filters Toolbar */}
      <div className="p-6 pb-2 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            {/* Search */}
            <div className="relative w-72">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search by address or MLS..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1); // Reset to first page on search
                }}
                className="w-full bg-[#0a0a0c] border border-zinc-800 text-sm text-zinc-200 rounded py-2 pl-9 pr-3 placeholder-zinc-600 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all"
              />
            </div>

            {/* Dropdowns */}
            <button className="px-3 py-2 bg-[#0a0a0c] border border-zinc-800 rounded flex items-center gap-2 text-sm text-zinc-300 hover:border-zinc-600 transition-colors">
              Price Range
              <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
            <button className="px-3 py-2 bg-[#0a0a0c] border border-zinc-800 rounded flex items-center gap-2 text-sm text-zinc-300 hover:border-zinc-600 transition-colors">
              Status
              <svg className="w-3.5 h-3.5 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>

          {/* View Switcher */}
          <div className="flex items-center rounded border border-zinc-800 bg-[#0a0a0c] p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'grid'
                  ? 'bg-zinc-800 text-amber-500 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded transition-colors ${
                viewMode === 'list'
                  ? 'bg-zinc-800 text-amber-500 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="flex-1 overflow-y-auto p-6 pt-2">
        {currentLots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {currentLots.map((lot) => (
              <LotCard key={lot.id} lot={lot} onClick={() => onLotClick?.(lot)} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full border border-zinc-700 bg-zinc-900 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-zinc-600" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-300 mb-2">No lots found</h3>
              <p className="text-sm text-zinc-500">
                Try adjusting your search or filters
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {currentLots.length > 0 && (
        <footer className="h-14 border-t border-zinc-800/40 bg-[#050505] flex items-center justify-between px-6 shrink-0 z-10">
          <span className="text-xs text-zinc-500">
            Showing{' '}
            <span className="text-zinc-300 font-medium">
              {startIndex + 1}-{Math.min(endIndex, filteredLots.length)}
            </span>{' '}
            of <span className="text-zinc-300 font-medium">{filteredLots.length}</span> lots
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-7 h-7 flex items-center justify-center rounded border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-7 h-7 flex items-center justify-center rounded text-xs transition-colors ${
                  currentPage === page
                    ? 'bg-zinc-800 text-white font-medium'
                    : 'text-zinc-500 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-7 h-7 flex items-center justify-center rounded border border-zinc-800 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </footer>
      )}
    </>
  );
}
