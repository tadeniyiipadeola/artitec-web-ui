'use client';

import { useState, useRef } from 'react';
import { useCommunityData } from '../context/CommunityDataContext';
import type { Lot } from '../context/CommunityDataContext';

interface Buyer {
  initials: string;
  fullName: string;
  approvalId: string;
  model: string;
  budget: string;
}

export default function PhasePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  const { phases, createPhase, updatePhaseMap, addLot, updateLot } = useCommunityData();

  const [selectedPhaseId, setSelectedPhaseId] = useState<string>('1');
  const [showPhaseSelector, setShowPhaseSelector] = useState(false);
  const [showNewPhaseModal, setShowNewPhaseModal] = useState(false);
  const [newPhaseName, setNewPhaseName] = useState('');
  const [newPhaseDescription, setNewPhaseDescription] = useState('');

  const [isPlacingLot, setIsPlacingLot] = useState(false);
  const [showNewLotForm, setShowNewLotForm] = useState(false);
  const [newLotPosition, setNewLotPosition] = useState<{ x: number; y: number } | null>(null);
  const [newLotNumber, setNewLotNumber] = useState('');

  const selectedPhase = phases.find(p => p.id === selectedPhaseId) || phases[0] || null;

  const [selectedLot, setSelectedLot] = useState<Lot | null>(null);
  const [lotStatus, setLotStatus] = useState<'available' | 'reserved' | 'sold' | 'hold'>('available');
  const [basePrice, setBasePrice] = useState('145,000');
  const [premium, setPremium] = useState('0.00');
  const [adminNotes, setAdminNotes] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [buyer] = useState<Buyer>({
    initials: 'JW',
    fullName: 'James & Sarah Wilson',
    approvalId: 'AP-9921',
    model: 'The Aspen',
    budget: '$850k+'
  });

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && selectedPhase) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          await updatePhaseMap(selectedPhaseId, reader.result as string);
        } catch (error) {
          console.error('Failed to upload phase map:', error);
          alert('Failed to upload phase map. Please try again.');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPlacingLot) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setNewLotPosition({ x, y });
    setShowNewLotForm(true);
    setIsPlacingLot(false);
  };

  const handleAddLot = async () => {
    if (!newLotPosition || !newLotNumber.trim() || !selectedPhase) return;

    const newLot: Lot = {
      id: `${selectedPhaseId}-${Date.now()}`,
      number: newLotNumber,
      status: lotStatus,
      position: newLotPosition
    };

    try {
      await addLot(selectedPhaseId, newLot);

      // Reset form
      setShowNewLotForm(false);
      setNewLotPosition(null);
      setNewLotNumber('');
      setLotStatus('available');
    } catch (error) {
      console.error('Failed to add lot:', error);
      alert('Failed to add lot. Please try again.');
    }
  };

  const handleCreatePhase = async () => {
    try {
      await createPhase({
        name: newPhaseName,
        description: newPhaseDescription,
        mapImage: null
      });

      setShowNewPhaseModal(false);
      setNewPhaseName('');
      setNewPhaseDescription('');
    } catch (error) {
      console.error('Failed to create phase:', error);
      alert('Failed to create phase. Please try again.');
    }
  };

  const getDotColor = (status: string) => {
    switch (status) {
      case 'sold':
        return 'bg-emerald-500 border-emerald-600';
      case 'reserved':
        return 'bg-amber-500 border-amber-600';
      case 'available':
        return 'bg-blue-500 border-blue-600';
      case 'hold':
        return 'bg-gray-400 border-gray-500';
      default:
        return 'bg-blue-500 border-blue-600';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 overflow-hidden" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top Navigation Bar */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 z-30">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold text-slate-900">Inventory Management</h1>
            <div className="flex items-center gap-1 text-[10px] text-gray-500">
              <span>Admin</span>
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span>{selectedPhase?.name || 'No Phase'}</span>
              <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-slate-600 font-medium">Lot Editor</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowPhaseSelector(!showPhaseSelector)}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <span className="text-xs font-medium text-gray-700">View All Phases</span>
          </button>
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-medium text-green-700">Architect Platform Connected</span>
          </div>
          <button className="p-2 text-gray-400 hover:text-slate-900 hover:bg-gray-100 rounded-full relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
        </div>
      </header>

      {/* Phase Selector Dropdown */}
      {showPhaseSelector && (
        <div className="absolute top-16 right-4 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-40 overflow-hidden mt-2">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
            <h3 className="font-semibold text-slate-900">All Phases</h3>
            <button
              onClick={() => setShowPhaseSelector(false)}
              className="text-gray-400 hover:text-slate-900"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {phases.map((phase) => (
              <button
                key={phase.id}
                onClick={() => {
                  setSelectedPhaseId(phase.id);
                  setShowPhaseSelector(false);
                  setSelectedLot(null);
                }}
                className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                  selectedPhaseId === phase.id ? 'bg-indigo-50' : ''
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-slate-900 text-sm">{phase.name}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{phase.description}</p>
                  </div>
                  {selectedPhaseId === phase.id && (
                    <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className="flex gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500">Total:</span>
                    <span className="font-semibold text-slate-900">{phase.stats.total}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500">Available:</span>
                    <span className="font-semibold text-emerald-600">{phase.stats.available}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-gray-500">Sold:</span>
                    <span className="font-semibold text-amber-600">{phase.stats.sold}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <div className="p-3 border-t border-gray-100 bg-gray-50">
            <button
              onClick={() => {
                setShowNewPhaseModal(true);
                setShowPhaseSelector(false);
              }}
              className="w-full py-2 px-4 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              + Create New Phase
            </button>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="flex-1 relative overflow-hidden bg-[#f0f4f8]">
        {/* Floating Map Toolbar */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <div className="backdrop-blur-md bg-white/95 p-1.5 rounded-lg shadow-sm border border-gray-200/50 flex flex-col gap-1">
            <button className="p-2 hover:bg-gray-100 rounded-md text-gray-600 transition-colors" title="Zoom In">
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-md text-gray-600 transition-colors" title="Zoom Out">
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 12H4" />
              </svg>
            </button>
            <div className="h-px bg-gray-200 my-1"></div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-2 hover:bg-indigo-50 rounded-md text-indigo-600 transition-colors"
              title="Upload Phase Map"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
            <button
              onClick={() => setIsPlacingLot(!isPlacingLot)}
              className={`p-2 rounded-md transition-colors ${
                isPlacingLot
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'hover:bg-emerald-50 text-emerald-600'
              }`}
              title="Add New Lot"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Placing Lot Indicator */}
        {isPlacingLot && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 backdrop-blur-md bg-emerald-50/95 px-4 py-2 rounded-lg shadow-sm border border-emerald-200">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-emerald-600 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-medium text-emerald-900">Click on the map to place a new lot</span>
              <button
                onClick={() => setIsPlacingLot(false)}
                className="ml-2 text-emerald-600 hover:text-emerald-900"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Phase Info Badge */}
        {!isPlacingLot && selectedPhase && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 backdrop-blur-md bg-white/95 px-4 py-2 rounded-lg shadow-sm border border-gray-200/50">
            <div className="text-center">
              <h2 className="font-semibold text-slate-900 text-sm">{selectedPhase.name}</h2>
              <div className="flex items-center gap-3 mt-1 text-xs">
                <span className="text-blue-600 font-medium">{selectedPhase.stats.available} Available</span>
                <span className="text-gray-300">•</span>
                <span className="text-amber-600 font-medium">{selectedPhase.stats.reserved} Reserved</span>
                <span className="text-gray-300">•</span>
                <span className="text-emerald-600 font-medium">{selectedPhase.stats.sold} Sold</span>
              </div>
            </div>
          </div>
        )}

        {/* Map Display */}
        <div
          ref={mapContainerRef}
          onClick={handleMapClick}
          className={`absolute inset-0 z-0 flex items-center justify-center overflow-auto ${
            isPlacingLot ? 'cursor-crosshair' : ''
          }`}
          style={{ scrollbarWidth: 'thin' }}
        >
          {!selectedPhase ? (
            /* No phase selected */
            <div className="text-center bg-white/90 backdrop-blur-sm rounded-xl p-8 border-2 border-dashed border-gray-300">
              <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No Phase Selected</h3>
              <p className="text-sm text-gray-500 mb-4">Create a new phase to get started</p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNewPhaseModal(true);
                }}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
              >
                Create New Phase
              </button>
            </div>
          ) : selectedPhase.mapImage ? (
            /* Display uploaded image with lots */
            <div className="relative inline-block">
              <img
                src={selectedPhase.mapImage}
                alt={`${selectedPhase.name} map`}
                className="max-w-full h-auto rounded-xl shadow-2xl"
                style={{ pointerEvents: 'none' }}
              />
              {/* Lots as circular dots */}
              {selectedPhase.lots.map((lot) => (
                <button
                  key={lot.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLot(lot);
                  }}
                  style={{
                    position: 'absolute',
                    left: `${lot.position.x}px`,
                    top: `${lot.position.y}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className={`group relative ${isPlacingLot ? 'pointer-events-none' : ''}`}
                  title={lot.number}
                >
                  {/* Dot */}
                  <div className={`w-6 h-6 rounded-full border-2 ${getDotColor(lot.status)} shadow-lg transition-all group-hover:scale-125 ${
                    selectedLot?.id === lot.id ? 'ring-4 ring-white scale-125' : ''
                  }`}></div>

                  {/* Label */}
                  <div className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md border border-gray-200 text-xs font-semibold ${
                    selectedLot?.id === lot.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity pointer-events-none`}>
                    {lot.number}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Display placeholder */
            <div className="relative w-[1200px] h-[800px] bg-white shadow-xl rounded-xl border border-gray-200 transform scale-90 origin-center">
              {/* Grid Lines */}
              <div className="absolute inset-0 opacity-50" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

              {/* Roads */}
              <div className="absolute top-1/2 left-0 w-full h-12 bg-gray-100 border-y border-gray-200 flex items-center justify-center -translate-y-1/2">
                <span className="text-xs text-gray-400 font-medium tracking-[0.5em] uppercase">Highland Avenue</span>
              </div>
              <div className="absolute left-1/2 top-0 h-full w-12 bg-gray-100 border-x border-gray-200 flex items-center justify-center -translate-x-1/2">
                <span className="text-xs text-gray-400 font-medium tracking-[0.5em] uppercase transform -rotate-90">Pine Drive</span>
              </div>

              {/* Upload Prompt */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center bg-white/90 backdrop-blur-sm rounded-xl p-8 border-2 border-dashed border-gray-300">
                  <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No Phase Map Uploaded</h3>
                  <p className="text-sm text-gray-500 mb-4">Upload a site plan image to visualize lots</p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors pointer-events-auto"
                  >
                    Upload Phase Map
                  </button>
                </div>
              </div>

              {/* Lots as dots */}
              {selectedPhase.lots.map((lot) => (
                <button
                  key={lot.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedLot(lot);
                  }}
                  style={{
                    position: 'absolute',
                    left: `${lot.position.x}px`,
                    top: `${lot.position.y}px`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className={`group relative ${isPlacingLot ? 'pointer-events-none' : ''}`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 ${getDotColor(lot.status)} shadow-lg transition-all group-hover:scale-125 ${
                    selectedLot?.id === lot.id ? 'ring-4 ring-white scale-125' : ''
                  }`}></div>
                  <div className={`absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md border border-gray-200 text-xs font-semibold ${
                    selectedLot?.id === lot.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity pointer-events-none`}>
                    {lot.number}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Admin Panel */}
        {selectedLot && !isPlacingLot && (
          <div className="absolute top-4 right-4 bottom-4 w-[400px] bg-white rounded-xl border border-gray-200 shadow-2xl flex flex-col z-20 overflow-hidden">
            {/* Panel Header */}
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h2 className="font-semibold text-slate-900 text-base">Edit {selectedLot.number}</h2>
                  <span className={`w-3 h-3 rounded-full ${getDotColor(selectedLot.status).split(' ')[0]}`}></span>
                </div>
                <p className="text-[11px] text-gray-500 mt-0.5">Last updated by Jane A. • 2 hours ago</p>
              </div>
              <div className="flex gap-2">
                <button className="text-gray-400 hover:text-slate-900 p-1 hover:bg-gray-100 rounded">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
                <button onClick={() => setSelectedLot(null)} className="text-gray-400 hover:text-slate-900 p-1 hover:bg-gray-100 rounded">
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Panel Content Form */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* 1. Status Control */}
              <div>
                <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide mb-2 block">Lot Availability Status</label>
                <div className="grid grid-cols-4 gap-2 bg-gray-50 p-1 rounded-lg border border-gray-100">
                  {['available', 'reserved', 'sold', 'hold'].map((status) => (
                    <label key={status} className="cursor-pointer">
                      <input
                        type="radio"
                        name="status"
                        checked={lotStatus === status}
                        onChange={() => setLotStatus(status as any)}
                        className="peer sr-only"
                      />
                      <div className={`flex items-center justify-center py-1.5 rounded-md text-[10px] font-medium transition-all border ${
                        lotStatus === status
                          ? status === 'reserved'
                            ? 'bg-white text-amber-700 shadow-sm border-amber-100'
                            : status === 'sold'
                            ? 'bg-white text-emerald-700 shadow-sm border-emerald-100'
                            : 'bg-white text-slate-900 shadow-sm border-gray-200'
                          : 'text-gray-500 border-transparent'
                      }`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* 2. Buyer Assignment */}
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3 relative overflow-hidden">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wide flex items-center gap-2">
                    <svg className="w-3 h-3 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    Assign Buyer
                  </label>
                  <span className="text-[9px] font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">Architect Platform</span>
                </div>

                <p className="text-[10px] text-gray-500">Search for pre-approved buyers from the architect portal. Only approved clients can be assigned.</p>

                {/* Search Input */}
                <div className="relative group">
                  <svg className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400 group-focus-within:text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, email or approval ID..."
                    className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-xs placeholder-gray-400 text-slate-900 outline-none transition-all focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>

                {/* Selected Buyer Card */}
                <div className="bg-white rounded-lg border border-indigo-100 p-3 shadow-sm relative group cursor-pointer hover:border-indigo-300 transition-colors">
                  <div className="absolute top-2 right-2 text-green-500 bg-green-50 rounded-full p-0.5" title="Pre-Approved">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">{buyer.initials}</div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">{buyer.fullName}</p>
                      <p className="text-[10px] text-gray-500">ID: {buyer.approvalId} • Pre-approved</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-50 flex gap-2">
                    <div className="px-1.5 py-0.5 rounded bg-gray-50 border border-gray-100 text-[9px] text-gray-500 font-medium">Model: {buyer.model}</div>
                    <div className="px-1.5 py-0.5 rounded bg-gray-50 border border-gray-100 text-[9px] text-gray-500 font-medium">Budget: {buyer.budget}</div>
                  </div>
                </div>
              </div>

              {/* 3. Financials & Pricing */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-medium text-gray-500 mb-1 block">Base Lot Price</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400 text-xs">$</span>
                    <input
                      type="text"
                      value={basePrice}
                      onChange={(e) => setBasePrice(e.target.value)}
                      className="w-full pl-6 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-medium text-gray-500 mb-1 block">Premium/Adjustment</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-gray-400 text-xs">+</span>
                    <input
                      type="text"
                      value={premium}
                      onChange={(e) => setPremium(e.target.value)}
                      className="w-full pl-6 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Notes */}
              <div>
                <label className="text-[10px] font-medium text-gray-500 mb-1 block">Admin Notes</label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full p-3 bg-white border border-gray-200 rounded-lg text-xs min-h-[80px] text-slate-700 outline-none resize-none placeholder-gray-400 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  placeholder="Add internal notes about this transaction..."
                />
              </div>

              {/* Warning Area */}
              <div className="flex gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                <svg className="w-4 h-4 text-amber-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div className="text-[10px] text-amber-800 leading-relaxed">
                  <span className="font-semibold">Verification Required:</span> Changing status to "Reserved" will trigger a notification to the Architect Platform. Ensure deposit is verified.
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-gray-100 bg-white z-10">
              <div className="flex gap-3">
                <button className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium rounded-lg shadow-sm hover:shadow transition-all flex items-center justify-center gap-2">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                  </svg>
                  Update Status
                </button>
                <button
                  onClick={() => setSelectedLot(null)}
                  className="px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-slate-700 text-xs font-medium rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* New Lot Form Modal */}
      {showNewLotForm && newLotPosition && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Add New Lot</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lot Number</label>
                <input
                  type="text"
                  value={newLotNumber}
                  onChange={(e) => setNewLotNumber(e.target.value)}
                  placeholder="e.g., Lot A-05"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Initial Status</label>
                <div className="grid grid-cols-2 gap-2">
                  {['available', 'reserved', 'sold', 'hold'].map((status) => (
                    <label key={status} className="cursor-pointer">
                      <input
                        type="radio"
                        name="newLotStatus"
                        checked={lotStatus === status}
                        onChange={() => setLotStatus(status as any)}
                        className="peer sr-only"
                      />
                      <div className={`flex items-center justify-center py-2 rounded-md text-xs font-medium transition-all border ${
                        lotStatus === status
                          ? 'bg-slate-900 text-white shadow-sm border-slate-900'
                          : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'
                      }`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <div className="text-xs text-gray-600">
                  <strong>Position:</strong> x: {Math.round(newLotPosition.x)}, y: {Math.round(newLotPosition.y)}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowNewLotForm(false);
                  setNewLotPosition(null);
                  setNewLotNumber('');
                }}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddLot}
                disabled={!newLotNumber.trim()}
                className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Lot
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Phase Modal */}
      {showNewPhaseModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Create New Phase</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phase Name</label>
                <input
                  type="text"
                  value={newPhaseName}
                  onChange={(e) => setNewPhaseName(e.target.value)}
                  placeholder="e.g., Phase 4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newPhaseDescription}
                  onChange={(e) => setNewPhaseDescription(e.target.value)}
                  placeholder="e.g., Highland Development - West Section"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  setShowNewPhaseModal(false);
                  setNewPhaseName('');
                  setNewPhaseDescription('');
                }}
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePhase}
                disabled={!newPhaseName.trim()}
                className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Phase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
