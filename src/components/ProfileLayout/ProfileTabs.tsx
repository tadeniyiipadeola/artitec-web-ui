/**
 * ProfileTabs - Reusable tab navigation component
 * Sticky tab bar with active state indicators
 */

'use client';

import { ProfileTab } from '@/types/profile';

interface ProfileTabsProps {
  tabs: ProfileTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function ProfileTabs({ tabs, activeTab, onTabChange }: ProfileTabsProps) {
  return (
    <div className="sticky top-0 z-10 bg-white border-b border-slate-200">
      <div className="px-8">
        <nav className="flex gap-1 overflow-x-auto hide-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors
                ${activeTab === tab.id
                  ? 'text-brand-500'
                  : 'text-slate-600 hover:text-slate-900'
                }
              `}
            >
              <span className="flex items-center gap-2">
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`
                    px-2 py-0.5 rounded-full text-xs font-semibold
                    ${activeTab === tab.id
                      ? 'bg-brand-100 text-brand-600'
                      : 'bg-slate-100 text-slate-600'
                    }
                  `}>
                    {tab.badge}
                  </span>
                )}
              </span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500" />
              )}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
