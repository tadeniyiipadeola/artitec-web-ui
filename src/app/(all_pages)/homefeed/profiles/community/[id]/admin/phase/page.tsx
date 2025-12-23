'use client';

/**
 * ADMIN PHASE MANAGEMENT PAGE - ENHANCED WITH API INTEGRATION
 *
 * Allows community admins to:
 * - Create new phases with site plan images
 * - Add/edit lots with comprehensive details
 * - Manage lot status (available, reserved, sold)
 * - View interactive site plans
 * - Filter and sort lots
 * - Full API integration with TanStack Query
 * - Form validation with Zod
 */

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { phasesService } from '@/services/api';
import { buildersService } from '@/services/api/builders.service';
import {
  Phase,
  Lot,
  ViewMode,
  FilterStatus,
  SortBy,
  PhaseFormData,
  LotFormData,
  Coordinate,
} from '@/types';
import {
  phaseFormSchema,
  lotFormSchema,
  formatZodErrors,
  normalizePrice,
} from '@/lib/validations/phases';
import ImageUpload from '@/components/ui/ImageUpload';
import PhaseMapCanvas from '@/components/phases/PhaseMapCanvas';

export default function PhaseManagementPage() {
  const params = useParams();
  const communityId = params.id as string;  // Keep as string - backend uses string IDs
  const queryClient = useQueryClient();

  // State
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [selectedPhaseId, setSelectedPhaseId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterBuilder, setFilterBuilder] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortBy>('number');

  const [showNewPhaseModal, setShowNewPhaseModal] = useState(false);
  const [showNewLotModal, setShowNewLotModal] = useState(false);
  const [showEditLotModal, setShowEditLotModal] = useState(false);
  const [editingLot, setEditingLot] = useState<Lot | null>(null);
  const [selectedLot, setSelectedLot] = useState<Lot | null>(null);
  const [showAutoDetectModal, setShowAutoDetectModal] = useState(false);
  const [detectionMethod, setDetectionMethod] = useState<'yolo' | 'line_detection'>('yolo');

  // Form state
  const [phaseForm, setPhaseForm] = useState<Partial<PhaseFormData>>({
    name: '',
    description: '',
    sitePlanImage: null,
  });

  const [lotForm, setLotForm] = useState<Partial<LotFormData>>({
    builder: '',
    status: 'available',
    price: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // ========== REACT QUERY HOOKS ==========

  // Fetch builders
  const { data: buildersData } = useQuery({
    queryKey: ['builders'],
    queryFn: () => buildersService.getBuilders(1, 100), // Fetch first 100 builders
  });

  const builders = buildersData?.builders || [];

  // Fetch all phases
  const {
    data: phases = [],
    isLoading: phasesLoading,
    error: phasesError,
  } = useQuery({
    queryKey: ['phases', communityId],
    queryFn: () => phasesService.getPhases(communityId),
    enabled: !!communityId,
  });

  // Set initial selected phase
  if (!selectedPhaseId && phases.length > 0) {
    setSelectedPhaseId(phases[0].id.toString());
  }

  // Fetch lots for selected phase
  const {
    data: lots = [],
    isLoading: lotsLoading,
  } = useQuery({
    queryKey: ['lots', communityId, selectedPhaseId],
    queryFn: () =>
      phasesService.getLots(communityId, selectedPhaseId!),
    enabled: !!communityId && !!selectedPhaseId,
  });

  // Create phase mutation
  const createPhaseMutation = useMutation({
    mutationFn: (data: PhaseFormData) =>
      phasesService.createPhase(communityId, {
        name: data.name,
        description: data.description,
        community_id: communityId,
        sitePlanImage: data.sitePlanImage || undefined,
      }),
    onSuccess: (newPhase) => {
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
      setShowNewPhaseModal(false);
      resetPhaseForm();
      setSelectedPhaseId(newPhase.id.toString());
    },
    onError: (error: any) => {
      alert(error?.response?.data?.message || 'Failed to create phase');
    },
  });

  // Update phase mutation
  const updatePhaseMutation = useMutation({
    mutationFn: ({
      phaseId,
      data,
    }: {
      phaseId: string | number;
      data: Partial<PhaseFormData>;
    }) => phasesService.updatePhase(communityId, phaseId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
    },
  });

  // Delete phase mutation
  const deletePhaseMutation = useMutation({
    mutationFn: (phaseId: string | number) =>
      phasesService.deletePhase(communityId, phaseId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
    },
  });

  // Upload site plan mutation
  const uploadSitePlanMutation = useMutation({
    mutationFn: ({ phaseId, file }: { phaseId: string | number; file: File }) =>
      phasesService.uploadPhaseMap(communityId, phaseId, file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
    },
  });

  // Auto-detect lots mutation
  const autoDetectLotsMutation = useMutation({
    mutationFn: ({
      phaseId,
      method,
      autoSave,
    }: {
      phaseId: string | number;
      method: 'yolo' | 'line_detection';
      autoSave: boolean;
    }) =>
      phasesService.autoDetectLots(communityId, phaseId, {
        detection_method: method,
        auto_save: autoSave,
      }),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
      alert(`Detected ${result.detected_count} lots with ${result.detection_method}!`);
      setShowAutoDetectModal(false);
    },
    onError: (error: any) => {
      alert(error?.response?.data?.detail || 'Auto-detection failed');
    },
  });

  // Update lot boundary mutation
  const updateLotBoundaryMutation = useMutation({
    mutationFn: ({
      lotId,
      coordinates,
    }: {
      lotId: number;
      coordinates: Coordinate[];
    }) =>
      phasesService.updateLotBoundary(communityId, selectedPhaseId!, lotId, coordinates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
    },
  });

  // Create lot mutation
  const createLotMutation = useMutation({
    mutationFn: (data: LotFormData) =>
      phasesService.createLot(communityId, selectedPhaseId!, {
        ...data,
        phase_id: parseInt(selectedPhaseId!),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
      setShowNewLotModal(false);
      resetLotForm();
    },
    onError: (error: any) => {
      alert(error?.response?.data?.message || 'Failed to create lot');
    },
  });

  // Update lot mutation
  const updateLotMutation = useMutation({
    mutationFn: ({ lotNumber, data }: { lotNumber: number; data: Partial<LotFormData> }) =>
      phasesService.updateLot(communityId, selectedPhaseId!, lotNumber, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
      setShowEditLotModal(false);
      setEditingLot(null);
      resetLotForm();
    },
    onError: (error: any) => {
      alert(error?.response?.data?.message || 'Failed to update lot');
    },
  });

  // Update lot status mutation
  const updateLotStatusMutation = useMutation({
    mutationFn: ({ lotNumber, status }: { lotNumber: number; status: string }) =>
      phasesService.updateLotStatus(communityId, selectedPhaseId!, lotNumber, { status: status as any }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
    },
  });

  // Delete lot mutation
  const deleteLotMutation = useMutation({
    mutationFn: (lotNumber: number) =>
      phasesService.deleteLot(communityId, selectedPhaseId!, lotNumber),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['lots', communityId, selectedPhaseId] });
      queryClient.invalidateQueries({ queryKey: ['phases', communityId] });
    },
  });

  // ========== HANDLERS ==========

  const handleCreatePhase = () => {
    // Validate
    const result = phaseFormSchema.safeParse(phaseForm);
    if (!result.success) {
      const errors = formatZodErrors(result.error);
      const errorMap: Record<string, string> = {};
      errors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setFormErrors(errorMap);
      return;
    }

    createPhaseMutation.mutate(result.data);
  };

  const handleAddLot = () => {
    // Validate
    const result = lotFormSchema.safeParse(lotForm);
    if (!result.success) {
      const errors = formatZodErrors(result.error);
      const errorMap: Record<string, string> = {};
      errors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setFormErrors(errorMap);
      return;
    }

    createLotMutation.mutate(result.data);
  };

  const handleUpdateLot = () => {
    if (!editingLot) return;

    // Validate
    const result = lotFormSchema.safeParse(lotForm);
    if (!result.success) {
      const errors = formatZodErrors(result.error);
      const errorMap: Record<string, string> = {};
      errors.forEach((err) => {
        errorMap[err.field] = err.message;
      });
      setFormErrors(errorMap);
      return;
    }

    updateLotMutation.mutate({
      lotNumber: editingLot.number,
      data: result.data,
    });
  };

  const handleUpdateLotStatus = (lotNumber: number, status: string) => {
    updateLotStatusMutation.mutate({ lotNumber, status });
  };

  const handleDeleteLot = (lotNumber: number) => {
    if (!confirm('Are you sure you want to delete this lot?')) return;
    deleteLotMutation.mutate(lotNumber);
  };

  const handleDeletePhase = (phaseId: string) => {
    if (!confirm('Are you sure you want to delete this phase? This will delete all lots in this phase.')) return;
    deletePhaseMutation.mutate(phaseId);
  };

  const handleUploadSitePlan = (file: File) => {
    if (!selectedPhaseId) return;
    uploadSitePlanMutation.mutate({ phaseId: selectedPhaseId, file });
  };

  const handleAutoDetect = (autoSave: boolean = true) => {
    if (!selectedPhaseId) return;
    autoDetectLotsMutation.mutate({
      phaseId: selectedPhaseId,
      method: detectionMethod,
      autoSave,
    });
  };

  const handleBoundaryComplete = async (coordinates: Coordinate[]) => {
    // Open the new lot modal with the boundary coordinates pre-filled
    setLotForm({
      ...lotForm,
      // Store coordinates temporarily - we'll send them when creating the lot
    });
    setShowNewLotModal(true);
    // Note: We'll need to modify the create lot handler to include boundary coordinates
  };

  const handleBoundaryUpdate = async (lotId: number, coordinates: Coordinate[]) => {
    await updateLotBoundaryMutation.mutateAsync({ lotId, coordinates });
  };

  const resetPhaseForm = () => {
    setPhaseForm({
      name: '',
      description: '',
      sitePlanImage: null,
    });
    setFormErrors({});
  };

  const resetLotForm = () => {
    setLotForm({
      builder: '',
      status: 'available',
      price: '',
    });
    setFormErrors({});
  };

  const openEditLot = (lot: Lot) => {
    setLotForm({ ...lot });
    setEditingLot(lot);
    setShowEditLotModal(true);
  };

  // ========== COMPUTED VALUES ==========

  const selectedPhase = phases.find((p) => p.id.toString() === selectedPhaseId);

  // Filter and sort lots
  const getFilteredLots = () => {
    if (!lots) return [];

    let filtered = [...lots];

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter((lot) => lot.status === filterStatus);
    }

    // Filter by builder
    if (filterBuilder !== 'all') {
      filtered = filtered.filter((lot) => lot.builder === filterBuilder);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'number') return a.number - b.number;
      if (sortBy === 'price') {
        const priceA = normalizePrice(a.price);
        const priceB = normalizePrice(b.price);
        return priceA - priceB;
      }
      if (sortBy === 'sqft') {
        return (a.sqft || 0) - (b.sqft || 0);
      }
      return 0;
    });

    return filtered;
  };

  const filteredLots = getFilteredLots();

  // Calculate stats
  const totalLots = phases.reduce((sum, phase) => sum + (phase.lots?.length || 0), 0);
  const availableLots = phases.reduce(
    (sum, phase) => sum + (phase.lots?.filter((l) => l.status === 'available').length || 0),
    0
  );
  const soldLots = phases.reduce(
    (sum, phase) => sum + (phase.lots?.filter((l) => l.status === 'sold').length || 0),
    0
  );

  // ========== LOADING & ERROR STATES ==========

  if (phasesLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-gold-mid border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-sm text-gray-500">Loading phases...</p>
          </div>
        </div>
      </div>
    );
  }

  if (phasesError) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-600 font-semibold">Error loading phases</p>
          <p className="text-sm text-red-500 mt-2">{(phasesError as Error).message}</p>
        </div>
      </div>
    );
  }

  // ========== RENDER ==========

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Phase Management</h1>
            <p className="text-sm text-gray-500 mt-1">Create and manage community phases and lots</p>
          </div>
          <button
            onClick={() => setShowNewPhaseModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
          >
            + New Phase
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 p-5 shadow-sm">
          <p className="text-xs font-medium text-gray-500 uppercase">Total Phases</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{phases.length}</p>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 p-5 shadow-sm">
          <p className="text-xs font-medium text-gray-500 uppercase">Total Lots</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{totalLots}</p>
        </div>
        <div className="bg-emerald-50/70 backdrop-blur-sm rounded-2xl border border-emerald-200 p-5 shadow-sm">
          <p className="text-xs font-medium text-emerald-600 uppercase">Available</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{availableLots}</p>
        </div>
        <div className="bg-amber-50/70 backdrop-blur-sm rounded-2xl border border-amber-200 p-5 shadow-sm">
          <p className="text-xs font-medium text-amber-600 uppercase">Sold</p>
          <p className="text-2xl font-bold text-amber-700 mt-1">{soldLots}</p>
        </div>
      </div>

      {/* Phase Selector & View Toggle */}
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          {/* Phase Selector */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-medium text-gray-600 mb-2">Select Phase</label>
            <select
              value={selectedPhaseId || ''}
              onChange={(e) => setSelectedPhaseId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-mid/30 focus:border-gold-mid text-sm shadow-sm"
            >
              {phases.map((phase) => (
                <option key={phase.id} value={phase.id}>
                  {phase.name} - {phase.available} Available
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Toggle */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">View Mode</label>
            <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-gray-600 hover:text-slate-900'
                }`}
              >
                Table View
              </button>
              <button
                onClick={() => setViewMode('siteplan')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  viewMode === 'siteplan'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-gray-600 hover:text-slate-900'
                }`}
              >
                Site Plan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Site Plan View */}
      {viewMode === 'siteplan' && selectedPhase && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 overflow-hidden mb-6 shadow-sm">
          <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Site Plan - {selectedPhase.name}</h3>
            {(selectedPhase.sitePlanImage || selectedPhase.sitePlanImageUrl || selectedPhase.site_plan_image_url) && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowAutoDetectModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl text-sm font-semibold hover:shadow-lg transition-all"
                >
                  🤖 Auto-Detect Lots
                </button>
                <button
                  onClick={() => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*,.pdf';
                    input.onchange = (e: any) => {
                      const file = e.target?.files?.[0];
                      if (file) handleUploadSitePlan(file);
                    };
                    input.click();
                  }}
                  className="px-4 py-2 bg-gray-600 text-white rounded-xl text-sm font-semibold hover:bg-gray-700 transition-all"
                >
                  Change Image
                </button>
              </div>
            )}
          </div>
          <div className="p-6">
            {selectedPhase.sitePlanImage || selectedPhase.sitePlanImageUrl || selectedPhase.site_plan_image_url ? (
              <PhaseMapCanvas
                imageUrl={selectedPhase.sitePlanImage || selectedPhase.sitePlanImageUrl || selectedPhase.site_plan_image_url || ''}
                lots={lots}
                selectedLot={selectedLot}
                onSelectLot={setSelectedLot}
                onBoundaryComplete={handleBoundaryComplete}
                onBoundaryUpdate={handleBoundaryUpdate}
              />
            ) : (
              <div className="bg-gray-100 rounded-2xl p-12">
                <ImageUpload
                  value={null}
                  onChange={(file) => {
                    if (file) handleUploadSitePlan(file);
                  }}
                  uploadText="Upload Site Plan"
                  maxSizeMB={5}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Table View */}
      {viewMode === 'table' && selectedPhase && (
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          {/* Phase Header */}
          <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h3 className="text-lg font-bold text-slate-900">{selectedPhase.name}</h3>
              <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                {selectedPhase.available} Available
              </span>
              <span className="text-sm text-gray-500">{lots.length} Total Lots</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowNewLotModal(true)}
                className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg text-xs font-semibold hover:shadow-lg transition-all"
              >
                + Add Lot
              </button>
              <button
                onClick={() => handleDeletePhase(selectedPhase.id.toString())}
                className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-semibold hover:bg-red-100 transition-colors"
              >
                Delete Phase
              </button>
            </div>
          </div>

          {/* Filters & Sort */}
          <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[150px]">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-gold-mid/30"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <select
                value={filterBuilder}
                onChange={(e) => setFilterBuilder(e.target.value)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-gold-mid/30"
              >
                <option value="all">All Builders</option>
                {builders.map((builder) => (
                  <option key={builder} value={builder}>
                    {builder}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 min-w-[150px]">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortBy)}
                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-gold-mid/30"
              >
                <option value="number">Sort by Lot #</option>
                <option value="price">Sort by Price</option>
                <option value="sqft">Sort by Sq Ft</option>
              </select>
            </div>
            <div className="text-xs text-gray-500">
              Showing {filteredLots.length} of {lots.length} lots
            </div>
          </div>

          {/* Lots Table */}
          {lotsLoading ? (
            <div className="flex items-center justify-center p-12">
              <div className="text-center">
                <div className="w-10 h-10 border-4 border-gold-mid border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                <p className="text-sm text-gray-500">Loading lots...</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Lot #</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Model</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Builder</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sq Ft</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Bed/Bath</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredLots.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-8 text-center text-sm text-gray-500">
                        No lots match your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredLots.map((lot) => (
                      <tr key={lot.number} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">Lot {lot.number}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{lot.model || '-'}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{lot.builder}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {lot.sqft ? `${lot.sqft.toLocaleString()} sq ft` : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {lot.bedrooms && lot.bathrooms ? `${lot.bedrooms} / ${lot.bathrooms}` : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-slate-900">{lot.price}</td>
                        <td className="px-6 py-4">
                          <select
                            value={lot.status}
                            onChange={(e) => handleUpdateLotStatus(lot.number, e.target.value)}
                            className={`px-3 py-1 rounded-full text-xs font-bold uppercase border-2 ${
                              lot.status === 'available'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : lot.status === 'reserved'
                                ? 'bg-orange-50 text-orange-700 border-orange-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            <option value="available">Available</option>
                            <option value="reserved">Reserved</option>
                            <option value="sold">Sold</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => openEditLot(lot)}
                            className="text-gold-mid hover:text-gold-deep text-xs font-semibold mr-3 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteLot(lot.number)}
                            className="text-red-600 hover:text-red-700 text-xs font-semibold transition-colors"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {phases.length === 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <svg
            className="w-16 h-16 mx-auto text-gray-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Phases Yet</h3>
          <p className="text-sm text-gray-500 mb-4">Get started by creating your first phase</p>
          <button
            onClick={() => setShowNewPhaseModal(true)}
            className="px-4 py-2 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg font-semibold text-sm hover:shadow-lg transition-all"
          >
            + Create First Phase
          </button>
        </div>
      )}

      {/* New Phase Modal */}
      {showNewPhaseModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Create New Phase</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phase Name *</label>
                <input
                  type="text"
                  value={phaseForm.name || ''}
                  onChange={(e) => {
                    setPhaseForm({ ...phaseForm, name: e.target.value });
                    setFormErrors({ ...formErrors, name: '' });
                  }}
                  placeholder="e.g., Phase 2"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.name
                      ? 'border-red-300 focus:ring-red-500/20'
                      : 'border-gray-300 focus:ring-gold-mid/30'
                  }`}
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-600">{formErrors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={phaseForm.description || ''}
                  onChange={(e) => setPhaseForm({ ...phaseForm, description: e.target.value })}
                  placeholder="Optional description"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-mid/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Site Plan Image</label>
                <ImageUpload
                  value={null}
                  onChange={(file) => setPhaseForm({ ...phaseForm, sitePlanImage: file })}
                  maxSizeMB={5}
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowNewPhaseModal(false);
                  resetPhaseForm();
                }}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                disabled={createPhaseMutation.isPending}
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePhase}
                disabled={createPhaseMutation.isPending}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {createPhaseMutation.isPending ? 'Creating...' : 'Create Phase'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New/Edit Lot Modal */}
      {(showNewLotModal || showEditLotModal) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {showEditLotModal ? 'Edit Lot' : 'Add New Lot'}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lot Number *</label>
                <input
                  type="number"
                  value={lotForm.number || ''}
                  onChange={(e) => {
                    setLotForm({ ...lotForm, number: parseInt(e.target.value) });
                    setFormErrors({ ...formErrors, number: '' });
                  }}
                  placeholder="e.g., 201"
                  disabled={showEditLotModal}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 disabled:bg-gray-100 ${
                    formErrors.number ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {formErrors.number && <p className="mt-1 text-xs text-red-600">{formErrors.number}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Model Name</label>
                <input
                  type="text"
                  value={lotForm.model || ''}
                  onChange={(e) => setLotForm({ ...lotForm, model: e.target.value })}
                  placeholder="e.g., The Madison"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Builder</label>
                <select
                  value={lotForm.builder || ''}
                  onChange={(e) => {
                    setLotForm({ ...lotForm, builder: e.target.value });
                    setFormErrors({ ...formErrors, builder: '' });
                  }}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.builder ? 'border-red-300' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select a builder (optional)</option>
                  {builders.map((builder) => (
                    <option key={builder.id} value={builder.id}>
                      {builder.companyName || builder.displayName}
                    </option>
                  ))}
                </select>
                {formErrors.builder && <p className="mt-1 text-xs text-red-600">{formErrors.builder}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
                <input
                  type="text"
                  value={lotForm.price || ''}
                  onChange={(e) => {
                    setLotForm({ ...lotForm, price: e.target.value });
                    setFormErrors({ ...formErrors, price: '' });
                  }}
                  placeholder="e.g., $120,000"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    formErrors.price ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {formErrors.price && <p className="mt-1 text-xs text-red-600">{formErrors.price}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Square Feet</label>
                <input
                  type="number"
                  value={lotForm.sqft || ''}
                  onChange={(e) => setLotForm({ ...lotForm, sqft: parseInt(e.target.value) })}
                  placeholder="e.g., 2500"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
                <input
                  type="number"
                  value={lotForm.bedrooms || ''}
                  onChange={(e) => setLotForm({ ...lotForm, bedrooms: parseInt(e.target.value) })}
                  placeholder="e.g., 3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
                <input
                  type="number"
                  step="0.5"
                  value={lotForm.bathrooms || ''}
                  onChange={(e) => setLotForm({ ...lotForm, bathrooms: parseFloat(e.target.value) })}
                  placeholder="e.g., 2.5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stories</label>
                <input
                  type="number"
                  value={lotForm.stories || ''}
                  onChange={(e) => setLotForm({ ...lotForm, stories: parseInt(e.target.value) })}
                  placeholder="e.g., 2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Garage Spaces</label>
                <input
                  type="number"
                  value={lotForm.garageSpaces || ''}
                  onChange={(e) => setLotForm({ ...lotForm, garageSpaces: parseInt(e.target.value) })}
                  placeholder="e.g., 2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Move-In Date</label>
                <input
                  type="date"
                  value={lotForm.moveInDate || ''}
                  onChange={(e) => setLotForm({ ...lotForm, moveInDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                <select
                  value={lotForm.status || 'available'}
                  onChange={(e) => setLotForm({ ...lotForm, status: e.target.value as any })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                >
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  if (showNewLotModal) setShowNewLotModal(false);
                  if (showEditLotModal) {
                    setShowEditLotModal(false);
                    setEditingLot(null);
                  }
                  resetLotForm();
                }}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                disabled={createLotMutation.isPending || updateLotMutation.isPending}
              >
                Cancel
              </button>
              <button
                onClick={showEditLotModal ? handleUpdateLot : handleAddLot}
                disabled={createLotMutation.isPending || updateLotMutation.isPending}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {(createLotMutation.isPending || updateLotMutation.isPending)
                  ? 'Saving...'
                  : showEditLotModal
                  ? 'Update Lot'
                  : 'Add Lot'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auto-Detect Lots Modal */}
      {showAutoDetectModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">🤖 AI Lot Detection</h2>
            <p className="text-sm text-gray-600 mb-4">
              Choose a detection method to automatically find lot boundaries on your site plan.
            </p>

            <div className="space-y-3 mb-6">
              <label className="flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-purple-300 has-[:checked]:border-purple-600 has-[:checked]:bg-purple-50">
                <input
                  type="radio"
                  name="detection"
                  value="yolo"
                  checked={detectionMethod === 'yolo'}
                  onChange={(e) => setDetectionMethod(e.target.value as any)}
                  className="mt-1 text-purple-600 focus:ring-purple-500"
                />
                <div className="ml-3">
                  <div className="font-semibold text-gray-900">YOLOv8 AI Detection</div>
                  <div className="text-sm text-gray-600">
                    Deep learning model • 95-98% accuracy • Best for complex maps
                  </div>
                </div>
              </label>

              <label className="flex items-start p-4 border-2 rounded-xl cursor-pointer transition-all hover:border-purple-300 has-[:checked]:border-purple-600 has-[:checked]:bg-purple-50">
                <input
                  type="radio"
                  name="detection"
                  value="line_detection"
                  checked={detectionMethod === 'line_detection'}
                  onChange={(e) => setDetectionMethod(e.target.value as any)}
                  className="mt-1 text-purple-600 focus:ring-purple-500"
                />
                <div className="ml-3">
                  <div className="font-semibold text-gray-900">Line Detection</div>
                  <div className="text-sm text-gray-600">
                    Traditional CV • 60-75% accuracy • Faster processing
                  </div>
                </div>
              </label>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-6">
              <p className="text-xs text-blue-900">
                💡 <strong>Tip:</strong> Detected lots will be automatically saved. You can edit boundaries and details afterward.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowAutoDetectModal(false)}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                disabled={autoDetectLotsMutation.isPending}
              >
                Cancel
              </button>
              <button
                onClick={() => handleAutoDetect(true)}
                disabled={autoDetectLotsMutation.isPending}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all disabled:opacity-50"
              >
                {autoDetectLotsMutation.isPending ? 'Detecting...' : 'Start Detection'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
