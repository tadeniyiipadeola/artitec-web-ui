import React from 'react';

interface TabLinkProps {
  active: boolean;
  children: React.ReactNode;
  badge?: number;
  onClick?: () => void;
}

export default function TabLink({
  active,
  children,
  badge,
  onClick,
}: TabLinkProps) {
  return (
    <button
      onClick={onClick}
      className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
        active
          ? 'border-gray-900 text-gray-900'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
      }`}
    >
      {children}
      {badge && (
        <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-[10px] font-semibold">
          {badge.toLocaleString()}
        </span>
      )}
    </button>
  );
}
