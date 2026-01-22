'use client';

/**
 * REUSABLE TAB LINK COMPONENT
 * Matches the Community Profile page tab design
 * - Font: text-sm font-medium
 * - Active state: border-gray-900 text-gray-900
 * - Inactive state: border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300
 * - Border bottom indicator (2px)
 * - Optional badge display
 * - Smooth transitions
 */

export interface TabLinkProps {
  active: boolean;
  children: React.ReactNode;
  badge?: number;
  onClick?: () => void;
  theme?: 'light' | 'dark';
}

export function TabLink({ active, children, badge, onClick, theme = 'light' }: TabLinkProps) {
  return (
    <button
      onClick={onClick}
      className={`py-3 border-b-2 text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
        active
          ? theme === 'light'
            ? 'border-gray-900 text-gray-900'
            : 'border-white text-white'
          : theme === 'light'
          ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
          : 'border-transparent text-zinc-400 hover:text-zinc-200 hover:border-zinc-600'
      }`}
    >
      {children}
      {badge !== undefined && badge > 0 && (
        <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${theme === 'light' ? 'bg-gray-100 text-gray-600' : 'bg-zinc-800 text-zinc-300'}`}>
          {badge.toLocaleString()}
        </span>
      )}
    </button>
  );
}
