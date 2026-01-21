'use client';

import { Bed, Bath, Ruler, Car, Tag, ImageOff } from 'lucide-react';

export interface Lot {
  id: string;
  address: string;
  mls?: string;
  price: number;
  status: 'Move-in Ready' | 'Available' | 'Reserved' | 'Sold';
  lotSection: string;
  plan: string;
  beds: number;
  baths: number;
  sqft: number;
  garage: number;
  incentive?: string;
  image?: string;
}

interface LotCardProps {
  lot: Lot;
  onClick?: () => void;
}

export function LotCard({ lot, onClick }: LotCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Move-in Ready':
        return 'bg-emerald-500 text-white';
      case 'Available':
        return 'bg-blue-500 text-white';
      case 'Reserved':
        return 'bg-amber-500 text-white';
      case 'Sold':
        return 'bg-gray-600 text-white';
      default:
        return 'bg-gray-700 text-white';
    }
  };

  const formatSqft = (sqft: number) => {
    return (sqft / 1000).toFixed(1) + 'k';
  };

  return (
    <article
      onClick={onClick}
      className="group bg-[#0a0a0c] border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-600 transition-all shadow-sm flex flex-col cursor-pointer"
    >
      {/* Image Area */}
      <div className="relative h-52 bg-zinc-900 border-b border-zinc-800 flex items-center justify-center overflow-hidden">
        {/* Status Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className={`px-2 py-1 text-[10px] font-bold tracking-wider uppercase rounded shadow-sm ${getStatusColor(
              lot.status
            )}`}
          >
            {lot.status}
          </span>
        </div>

        {/* Image or Placeholder */}
        {lot.image ? (
          <img
            src={lot.image}
            alt={lot.address}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
          />
        ) : (
          <div className="w-full h-full bg-[#121215] flex items-center justify-center opacity-50 relative">
            <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
            <div className="w-10 h-10 rounded border border-blue-500/30 bg-blue-500/10 flex items-center justify-center text-blue-400 z-10 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <ImageOff className="w-5 h-5" />
            </div>
          </div>
        )}

        {/* Price Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent pt-12 flex justify-between items-end">
          <span className="text-xl font-semibold text-white tracking-tight">
            ${lot.price.toLocaleString()}
          </span>
          {lot.mls && (
            <span className="text-[10px] text-zinc-400 font-mono mb-0.5">
              MLS# {lot.mls}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-white truncate">{lot.address}</h3>
          <p className="text-xs text-zinc-500 mt-0.5 truncate">
            {lot.lotSection} • {lot.plan}
          </p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          <div className="flex flex-col items-center justify-center p-1.5 rounded bg-zinc-900/50 border border-zinc-800">
            <Bed className="w-3.5 h-3.5 text-zinc-400 mb-0.5" />
            <span className="text-xs font-medium text-zinc-200">{lot.beds}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 rounded bg-zinc-900/50 border border-zinc-800">
            <Bath className="w-3.5 h-3.5 text-zinc-400 mb-0.5" />
            <span className="text-xs font-medium text-zinc-200">{lot.baths}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 rounded bg-zinc-900/50 border border-zinc-800">
            <Ruler className="w-3.5 h-3.5 text-zinc-400 mb-0.5" />
            <span className="text-xs font-medium text-zinc-200">{formatSqft(lot.sqft)}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-1.5 rounded bg-zinc-900/50 border border-zinc-800">
            <Car className="w-3.5 h-3.5 text-zinc-400 mb-0.5" />
            <span className="text-xs font-medium text-zinc-200">{lot.garage}</span>
          </div>
        </div>

        {/* Incentive Footer */}
        <div className="mt-auto pt-3 border-t border-zinc-800/50 flex justify-between items-center">
          {lot.incentive ? (
            <span className="text-[10px] text-emerald-500 font-medium flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              {lot.incentive}
            </span>
          ) : (
            <span className="text-[10px] text-zinc-600 font-medium">NO INCENTIVES</span>
          )}
          <button className="text-xs text-zinc-500 hover:text-white transition-colors">
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
