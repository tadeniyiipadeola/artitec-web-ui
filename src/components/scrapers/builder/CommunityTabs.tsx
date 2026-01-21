'use client';

import { useState } from 'react';

export type CommunityTabType = 'overview' | 'floor-plans' | 'lots' | 'changes';

interface TabConfig {
  id: CommunityTabType;
  label: string;
  count?: number;
  badge?: {
    value: string | number;
    variant: 'default' | 'success' | 'warning';
  };
}

interface CommunityTabsProps {
  activeTab: CommunityTabType;
  onTabChange: (tab: CommunityTabType) => void;
  floorPlansCount?: number;
  lotsCount?: number;
  changesCount?: number;
}

export function CommunityTabs({
  activeTab,
  onTabChange,
  floorPlansCount = 0,
  lotsCount = 0,
  changesCount = 0,
}: CommunityTabsProps) {
  const tabs: TabConfig[] = [
    {
      id: 'overview',
      label: 'Overview',
    },
    {
      id: 'floor-plans',
      label: 'Floor Plans',
      count: floorPlansCount,
    },
    {
      id: 'lots',
      label: 'Lots',
      count: lotsCount,
    },
    {
      id: 'changes',
      label: 'Changes',
      badge: changesCount > 0 ? {
        value: `+${changesCount}`,
        variant: 'success'
      } : undefined,
    },
  ];

  const getBadgeStyles = (variant: 'default' | 'success' | 'warning') => {
    switch (variant) {
      case 'success':
        return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'warning':
        return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default:
        return 'text-zinc-600 bg-zinc-900 border-zinc-800';
    }
  };

  return (
    <div className="px-6 border-b border-zinc-800/40 bg-[#050505]">
      <div className="flex gap-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                isActive
                  ? 'text-amber-500 border-amber-500'
                  : 'text-zinc-400 hover:text-zinc-200 border-transparent'
              }`}
            >
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span
                  className={`ml-1 text-xs px-1.5 py-0.5 rounded-full border ${
                    isActive
                      ? 'text-amber-500/20 bg-amber-500/10 border-amber-500/20'
                      : 'text-zinc-600 bg-zinc-900 border-zinc-800'
                  }`}
                >
                  {tab.count}
                </span>
              )}
              {tab.badge && (
                <span
                  className={`ml-1 text-xs px-1.5 py-0.5 rounded-full border ${getBadgeStyles(
                    tab.badge.variant
                  )}`}
                >
                  {tab.badge.value}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
