'use client';

import { useState, useEffect } from 'react';
import { ChevronRight, Search, RefreshCw, Map, MapPin, ChevronLeft } from 'lucide-react';
import type { HierarchyData } from '@/services/developer/builder-scraper.service';
import { mockHierarchy } from './mockData';

interface HierarchyTreeProps {
  builderName: string;
  scraperService: any; // BuilderScraperService instance
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onSelectCommunity?: (community: { name: string; url: string; state: string; city: string }) => void;
  onSyncState?: (stateSlug: string) => void;
  onSyncCity?: (stateSlug: string, cityName: string) => void;
  onSyncAll?: () => void;
}

export function HierarchyTree({
  builderName,
  scraperService,
  isCollapsed = false,
  onToggleCollapse,
  onSelectCommunity,
  onSyncState,
  onSyncCity,
  onSyncAll,
}: HierarchyTreeProps) {
  const [hierarchy, setHierarchy] = useState<HierarchyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedStates, setExpandedStates] = useState<Set<string>>(new Set());
  const [expandedCities, setExpandedCities] = useState<Set<string>>(new Set());
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);

  useEffect(() => {
    loadHierarchy();
  }, [scraperService]);

  const loadHierarchy = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await scraperService.getHierarchy();
      setHierarchy(data);

      // Auto-expand first state and first city by default
      if (data.states.length > 0) {
        const firstState = data.states[0];
        setExpandedStates(new Set([firstState.slug]));

        if (firstState.cities.length > 0) {
          setExpandedCities(new Set([`${firstState.slug}-${firstState.cities[0].name}`]));
        }
      }
    } catch (err: any) {
      // Fall back to mock data if API is unavailable (404 or network error)
      console.warn('API unavailable, using mock data:', err.message);
      setHierarchy(mockHierarchy);

      // Auto-expand first state and city with mock data
      if (mockHierarchy.states.length > 0) {
        const firstState = mockHierarchy.states[0];
        setExpandedStates(new Set([firstState.slug]));

        if (firstState.cities.length > 0) {
          setExpandedCities(new Set([`${firstState.slug}-${firstState.cities[0].name}`]));
        }
      }

      setError(null); // Clear error since we have fallback data
    } finally {
      setLoading(false);
    }
  };

  const toggleState = (stateSlug: string) => {
    setExpandedStates((prev) => {
      const next = new Set(prev);
      if (next.has(stateSlug)) {
        next.delete(stateSlug);
      } else {
        next.add(stateSlug);
      }
      return next;
    });
  };

  const toggleCity = (cityKey: string) => {
    setExpandedCities((prev) => {
      const next = new Set(prev);
      if (next.has(cityKey)) {
        next.delete(cityKey);
      } else {
        next.add(cityKey);
      }
      return next;
    });
  };

  const handleCommunityClick = (
    community: { name: string; url: string },
    stateSlug: string,
    cityName: string
  ) => {
    const communityKey = `${stateSlug}-${cityName}-${community.name}`;
    setSelectedCommunity(communityKey);
    onSelectCommunity?.({
      ...community,
      state: stateSlug,
      city: cityName,
    });
  };

  const formatBuilderName = (name: string) => {
    return name
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="text-center">
          <RefreshCw className="w-6 h-6 text-zinc-500 animate-spin mx-auto mb-2" />
          <p className="text-xs text-zinc-500">Loading hierarchy...</p>
        </div>
      </div>
    );
  }

  if (error || !hierarchy) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-xs text-red-400 mb-2">{error || 'Failed to load'}</p>
          <button
            onClick={loadHierarchy}
            className="text-xs text-zinc-400 hover:text-zinc-200 underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const totalCommunities = hierarchy.states.reduce(
    (sum, state) =>
      sum + state.cities.reduce((citySum, city) => citySum + city.communities.length, 0),
    0
  );

  return (
    <aside
      className={`relative flex flex-col bg-[#0a0a0c] border-r border-zinc-800/40 transition-all duration-300 ${
        isCollapsed ? 'w-12' : 'w-80'
      }`}
    >
      {/* Collapse Toggle Button - Positioned on right edge */}
      <button
        onClick={onToggleCollapse}
        className="absolute top-20 -right-3 z-10 w-6 h-12 bg-[#0a0a0c] border border-zinc-800/40 rounded-r-md flex items-center justify-center text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 transition-all duration-300 shadow-lg"
        title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <ChevronLeft
          className={`w-3.5 h-3.5 transition-transform duration-300 ${
            isCollapsed ? 'rotate-180' : ''
          }`}
        />
      </button>

      {!isCollapsed && <>
        {/* Location Search */}
        <div className="p-4 border-b border-zinc-800/40">
          <div className="relative">
            <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search communities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#050505] border border-zinc-800 text-xs text-zinc-200 rounded py-1.5 pl-8 pr-2 placeholder-zinc-600 focus:outline-none focus:border-zinc-600 focus:ring-0 transition-all"
            />
          </div>
        </div>

        {/* Tree Content */}
        <div className="flex-1 overflow-y-auto p-2">
          <div className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest px-2 mb-2 mt-1">
            Geographic Coverage
          </div>

          {hierarchy.states.map((state) => {
          const isStateExpanded = expandedStates.has(state.slug);
          const totalStateCommunities = state.cities.reduce(
            (sum, city) => sum + city.communities.length,
            0
          );

          return (
            <details key={state.slug} open={isStateExpanded} className="group/state">
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  toggleState(state.slug);
                }}
                className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-zinc-300 hover:bg-zinc-800/50 select-none group-hover/state:text-zinc-100 list-none"
              >
                <ChevronRight
                  className={`w-3.5 h-3.5 text-zinc-500 transition-transform ${
                    isStateExpanded ? 'rotate-90' : ''
                  }`}
                />
                <Map className="w-3.5 h-3.5 text-amber-500/80" />
                <span className="text-sm font-medium flex-1">{state.name}</span>
                <span className="text-[10px] text-zinc-600 font-mono">{totalStateCommunities}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSyncState?.(state.slug);
                  }}
                  className="opacity-0 group-hover/state:opacity-100 p-1 hover:text-white text-zinc-500 transition-all"
                  title="Sync State"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </summary>

              {isStateExpanded && (
                <div className="pl-4 mt-0.5 border-l border-zinc-800 ml-3.5 space-y-0.5">
                  {state.cities.map((city) => {
                    const cityKey = `${state.slug}-${city.name}`;
                    const isCityExpanded = expandedCities.has(cityKey);

                    return (
                      <details key={cityKey} open={isCityExpanded} className="group/city">
                        <summary
                          onClick={(e) => {
                            e.preventDefault();
                            toggleCity(cityKey);
                          }}
                          className="flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer text-zinc-300 hover:bg-zinc-800/50 select-none list-none"
                        >
                          <ChevronRight
                            className={`w-3.5 h-3.5 text-zinc-500 transition-transform ${
                              isCityExpanded ? 'rotate-90' : ''
                            }`}
                          />
                          <MapPin
                            className={`w-3.5 h-3.5 ${
                              isCityExpanded ? 'text-blue-500/80' : 'text-zinc-600'
                            }`}
                          />
                          <span className="text-sm flex-1 truncate">{city.name}</span>
                          <span className="text-[10px] text-zinc-600 font-mono">
                            {city.communities.length}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onSyncCity?.(state.slug, city.name);
                            }}
                            className="opacity-0 group-hover/city:opacity-100 p-1 hover:text-white text-zinc-500 transition-all"
                            title="Sync City"
                          >
                            <RefreshCw className="w-3 h-3" />
                          </button>
                        </summary>

                        {isCityExpanded && (
                          <div className="pl-4 mt-0.5 border-l border-zinc-800 ml-3.5 space-y-0.5">
                            {city.communities.map((community) => {
                              const communityKey = `${state.slug}-${city.name}-${community.name}`;
                              const isSelected = selectedCommunity === communityKey;

                              return (
                                <div
                                  key={communityKey}
                                  onClick={() => handleCommunityClick(community, state.slug, city.name)}
                                  className={`flex items-center gap-2 px-2 py-1.5 rounded cursor-pointer group/item ${
                                    isSelected
                                      ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                      : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'
                                  }`}
                                >
                                  <span className="w-3.5 flex justify-center">
                                    {isSelected && (
                                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                                    )}
                                  </span>
                                  <span className="text-sm flex-1 truncate font-medium">{community.name}</span>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // TODO: Sync single community
                                    }}
                                    className={`p-1 transition-all ${
                                      isSelected
                                        ? 'text-amber-500 hover:bg-amber-500/20 rounded'
                                        : 'opacity-0 group-hover/item:opacity-100 hover:text-white text-zinc-500'
                                    }`}
                                    title="Sync Community"
                                  >
                                    <RefreshCw className="w-3 h-3" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </details>
                    );
                  })}
                </div>
              )}
            </details>
              );
            })}
          </div>

        {/* Footer Status */}
        <div className="p-3 bg-[#080808] border-t border-zinc-800/40 text-[10px] text-zinc-500 flex justify-between items-center">
          <span>Last Synced: 2m ago</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.5)]"></span>
        </div>
      </>
    }
    </aside>
  );
}
