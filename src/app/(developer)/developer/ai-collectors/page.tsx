'use client';

import { useState } from 'react';
import {
  Sparkles,
  Brain,
  Bot,
  Database,
  CheckCircle2,
  Activity,
  BarChart2,
  RefreshCw,
  Plus,
  Play,
  Settings2,
  Building2,
  Home,
} from 'lucide-react';

export default function AICollectorsPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="h-full overflow-y-auto">
      {/* Header */}
      <div className="h-20 px-8 flex items-center justify-between border-b border-zinc-800/50 bg-black/50 backdrop-blur-md">
        <div>
          <h1 className="text-xl font-medium text-zinc-100 tracking-tight">AI Collectors</h1>
          <p className="text-sm text-zinc-500">Intelligent data collection using AI agents</p>
        </div>
        <button
          onClick={() => setLoading(!loading)}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-zinc-300 text-sm transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Content */}
      <div className="p-8 space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center mb-3">
              <Brain className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">3/5</div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Active Collectors</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-emerald-500/10 flex items-center justify-center mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">847</div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Total Runs</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-amber-500/10 flex items-center justify-center mb-3">
              <BarChart2 className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">96.8%</div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Success Rate</div>
          </div>

          <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 transition-colors group">
            <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center mb-3">
              <Database className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl font-semibold text-zinc-100 tracking-tight">12,543</div>
            <div className="text-xs text-zinc-500 mt-1 font-medium">Entities Collected</div>
          </div>
        </div>

        {/* AI Collectors Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">AI Collection Agents</h2>
            <button className="text-xs text-zinc-400 hover:text-white px-2 py-1">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {/* Add New Collector Card */}
            <button className="relative group p-6 rounded-lg border border-dashed border-zinc-700 hover:border-zinc-500 bg-zinc-900/20 hover:bg-zinc-900/40 transition-all flex flex-col items-center justify-center gap-3 h-full min-h-[160px] text-center">
              <div className="w-10 h-10 rounded-full bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center transition-colors">
                <Plus className="w-5 h-5 text-zinc-400 group-hover:text-white" />
              </div>
              <div className="space-y-1">
                <span className="block text-sm font-medium text-zinc-200">Add AI Collector</span>
                <span className="block text-xs text-zinc-500">Configure a new AI agent</span>
              </div>
            </button>

            {/* Builder Discovery - Active */}
            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <Building2 className="w-14 h-14 text-zinc-700 group-hover:text-zinc-600 transition-colors transform rotate-12 scale-150" />
              </div>

              <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                        <Building2 className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-medium text-zinc-200">Builder Discovery</h3>
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
                  </div>
                  <p className="text-xs text-zinc-500 mb-3">
                    Discovers home builders from web searches and MLS data
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Web Search
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      MLS Integration
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">Last run: 15m ago</span>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Community Enrichment - Active */}
            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <Home className="w-14 h-14 text-zinc-700 group-hover:text-zinc-600 transition-colors transform rotate-12 scale-150" />
              </div>

              <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                        <Home className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-medium text-zinc-200">Community Enrichment</h3>
                    </div>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"></span>
                  </div>
                  <p className="text-xs text-zinc-500 mb-3">
                    Enriches community data with amenities, schools, and demographics
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Amenities
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Schools
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Demographics
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">Last run: 1h ago</span>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
                  >
                    <Settings2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Property Validator - Idle */}
            <div className="p-5 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-zinc-700 transition-all relative overflow-hidden group cursor-pointer">
              <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <h3 className="font-medium text-zinc-200">Property Validator</h3>
                    </div>
                    <div className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-500 border border-zinc-700">
                      Idle
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 mb-3">
                    Validates property data and cross-checks with public records
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Validation
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-zinc-800 text-zinc-400 border border-zinc-700">
                      Public Records
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                  <span className="text-[10px] text-zinc-500">Last run: 3h ago</span>
                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 px-2 py-1 rounded bg-zinc-100 hover:bg-white text-black text-[10px] font-semibold transition-colors"
                  >
                    <Play className="w-2.5 h-2.5" />
                    Run Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-zinc-100">Recent AI Collection Runs</h2>
            <button className="text-xs text-zinc-400 hover:text-white px-2 py-1">View all jobs</button>
          </div>

          <div className="w-full h-64 rounded-lg border border-zinc-800 bg-zinc-900/30 flex flex-col items-center justify-center text-center p-8">
            <div className="w-12 h-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <Activity className="w-5 h-5 text-zinc-600" />
            </div>
            <h3 className="text-sm font-medium text-zinc-300 mb-1">No active runs</h3>
            <p className="text-xs text-zinc-500 max-w-sm">
              No AI collection runs initiated recently. Click &quot;Run Now&quot; on an agent card above to start
              collecting data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
