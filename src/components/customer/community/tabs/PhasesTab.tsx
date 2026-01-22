'use client';

import { DevelopmentPhase } from '@/types/communityProfile';
import { PhaseEngagement } from '@/components/customer/community';
import {
  Download,
  PlusCircle,
  Layers,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Maximize2,
  Building,
  FileText,
  Mail,
} from 'lucide-react';
import Image from 'next/image';

interface PhasesTabProps {
  phases: DevelopmentPhase[];
}

export default function PhasesTab({ phases }: PhasesTabProps) {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 space-y-10">

      {/* Header & Overall Progress */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Development Phases</h1>
            <p className="text-sm text-gray-500 max-w-xl leading-relaxed">
              Track the community's growth from inception to completion. Monitor sales velocity, active builders, and upcoming lot releases.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-600 bg-white border border-gray-200 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
              <Download size={14} />
              Export Report
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white bg-gray-900 rounded-full shadow-sm hover:bg-gray-800 transition-colors">
              <PlusCircle size={14} />
              New Phase
            </button>
          </div>
        </div>

        {/* Global Stats Dashboard */}
        <div className="bg-white rounded-2xl border border-gray-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <Layers className="text-gray-600" size={16} />
              Master Plan Progress
            </h2>
            <span className="text-xs font-medium text-gray-500">Last updated: Today, 9:00 AM</span>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-xs font-medium mb-2">
              <span className="text-gray-900">
                {Math.round(((phases.reduce((acc, p) => acc + p.stats.soldLots, 0)) / (phases.reduce((acc, p) => acc + p.stats.totalLots, 0))) * 100)}% Sold
              </span>
              <span className="text-gray-500">Total Capacity: {phases.reduce((acc, p) => acc + p.stats.totalLots, 0)} Lots</span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gray-900 rounded-full relative"
                style={{ width: `${((phases.reduce((acc, p) => acc + p.stats.soldLots, 0)) / (phases.reduce((acc, p) => acc + p.stats.totalLots, 0))) * 100}%` }}
              >
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white/20 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Lots</p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">
                {phases.reduce((acc, p) => acc + p.stats.totalLots, 0)}
              </p>
            </div>
            <div className="space-y-1 relative">
              <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
              <p className="text-xs font-medium text-emerald-600 uppercase tracking-wider flex items-center gap-1">
                Sold <span className="bg-emerald-100 text-emerald-700 px-1 rounded text-[10px]">+12%</span>
              </p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">
                {phases.reduce((acc, p) => acc + p.stats.soldLots, 0)}
              </p>
            </div>
            <div className="space-y-1 relative">
              <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wider">Available</p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">
                {phases.reduce((acc, p) => acc + p.stats.availableLots, 0)}
              </p>
            </div>
            <div className="space-y-1 relative">
              <div className="hidden md:block absolute -left-4 top-1 bottom-1 w-px bg-gray-100"></div>
              <p className="text-xs font-medium text-gray-600 uppercase tracking-wider">Reserved</p>
              <p className="text-2xl font-bold text-gray-900 tracking-tight">
                {phases.reduce((acc, p) => acc + p.stats.reservedLots, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative pl-4 md:pl-8 space-y-12 border-l border-gray-200 ml-4 md:ml-6">
        {phases.map((phase, index) => (
          <div key={phase.id} className={`relative ${phase.status === 'completed' ? 'opacity-75 hover:opacity-100 transition-opacity' : ''}`}>
            {/* Timeline Dot */}
            <div className={`absolute -left-[39px] md:-left-[57px] top-6 h-6 w-6 rounded-full border-4 border-white shadow-md ring-1 ring-gray-100 flex items-center justify-center ${
              phase.status === 'completed' ? 'bg-emerald-500' :
              phase.status === 'current' ? 'bg-gray-900' :
              'bg-gray-200'
            }`}>
              {phase.status === 'completed' ? (
                <CheckCircle2 size={12} className="text-white" strokeWidth={3} />
              ) : phase.status === 'current' ? (
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
              ) : null}
            </div>

            {/* Phase Card */}
            <div className={`bg-white rounded-2xl overflow-hidden group ${
              phase.status === 'upcoming'
                ? 'border border-dashed border-gray-300 hover:border-gray-400 transition-colors'
                : 'border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow duration-300'
            }`}>

              {/* Phase Header */}
              {phase.status === 'upcoming' ? (
                <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-gray-600 text-[11px] font-semibold uppercase tracking-wide">
                        Coming Soon
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        Est. {phase.timeline.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                  </div>
                  <button className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <AlertCircle size={16} />
                    Join Waitlist
                  </button>
                </div>
              ) : phase.status === 'completed' ? (
                <>
                  <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-100/50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold uppercase tracking-wide">
                          Completed
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                          Sold Out {phase.timeline.end?.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-emerald-600 tracking-tight">100%</div>
                      <div className="text-xs text-gray-500 font-medium">Sold</div>
                    </div>
                  </div>
                  <div className="px-6 py-5 flex items-center justify-between">
                    <div className="grid grid-cols-3 gap-8">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{phase.stats.totalLots}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Total Homes</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-gray-900">12 mo</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Build Time</div>
                      </div>
                    </div>
                    <button className="text-sm font-medium text-gray-600 hover:text-gray-900 flex items-center gap-1">
                      View Historical Data <ArrowRight size={16} />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-gray-50/30 to-transparent">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-gray-100/50 border border-gray-200 text-gray-700 text-[11px] font-semibold uppercase tracking-wide">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-900"></span>
                          Selling Now
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                          Started {phase.timeline.start.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{phase.name}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900 tracking-tight">{phase.timeline.completionPercentage}%</div>
                      <div className="text-xs text-gray-500 font-medium">Completion</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Column: Visuals & Map (Span 5) */}
                    <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-gray-100 bg-gray-50/50">
                      <div className="space-y-6">
                        <div>
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider">Site Plan</h4>
                            <button className="text-xs text-gray-600 hover:text-gray-900 font-medium flex items-center gap-1">
                              Expand <Maximize2 size={12} />
                            </button>
                          </div>
                          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-white group shadow-sm cursor-pointer">
                            <Image
                              src={phase.siteplan}
                              alt={`${phase.name} site plan`}
                              fill
                              className="object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                              <div className="px-3 py-1.5 bg-white/90 backdrop-blur rounded-lg text-xs font-semibold text-gray-900 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                View Interactive Map
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                            <div className="text-xs text-gray-500 mb-1">Lot Size Avg</div>
                            <div className="text-sm font-semibold text-gray-900">0.25 - 0.5 Ac</div>
                          </div>
                          <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                            <div className="text-xs text-gray-500 mb-1">Starting At</div>
                            <div className="text-sm font-semibold text-gray-900">$145,000</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Details & Builders (Span 7) */}
                    <div className="lg:col-span-7 p-6 space-y-8">
                      {/* Builders Section */}
                      <div>
                        <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <Building size={14} />
                          Featured Builders
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {phase.builders.map((builder, idx) => (
                            <div key={idx} className="flex items-start gap-3 p-3 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all cursor-pointer group/builder">
                              <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100 flex-shrink-0">
                                <Image src={builder.logo} alt={builder.name} fill className="object-cover" />
                              </div>
                              <div>
                                <div className="text-sm font-semibold text-gray-900 group-hover/builder:text-gray-700 transition-colors">{builder.name}</div>
                                <div className="text-xs text-gray-500 mt-0.5">{builder.lotsBuilding} Lots Available</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Floor Plans Slider/Grid */}
                      <div>
                        <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                          <FileText size={14} />
                          Popular Models
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {phase.floorPlans.map((plan) => (
                            <div key={plan.id} className="group/card cursor-pointer">
                              <div className="aspect-[16/9] rounded-lg bg-gray-100 overflow-hidden relative mb-2">
                                <Image
                                  src={plan.image}
                                  alt={plan.name}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                                />
                                <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-medium text-white">
                                  {plan.sqft} sqft
                                </div>
                              </div>
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="text-sm font-semibold text-gray-900">{plan.name}</div>
                                  <div className="text-xs text-gray-500">{plan.beds} Bed • {plan.baths} Bath</div>
                                </div>
                                <div className="text-sm font-medium text-gray-900">{plan.startingPrice}+</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="pt-4 border-t border-gray-100 flex gap-3">
                        <button className="flex-1 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-2.5 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-2">
                          <Mail size={16} />
                          Contact Sales
                        </button>
                        <button className="px-4 py-2.5 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg text-sm font-medium transition-all">
                          View Brochure
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Engagement Section - Likes & Comments */}
              <PhaseEngagement phaseId={phase.id} phaseName={phase.name} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
