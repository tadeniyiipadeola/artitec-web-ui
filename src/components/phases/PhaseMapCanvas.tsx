'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Stage, Layer, Image as KonvaImage, Line, Circle, Text, Arrow, Group } from 'react-konva';
import type { Lot, Coordinate } from '@/types/phases';
import { Maximize2, Minimize2, RotateCcw, Navigation } from 'lucide-react';

interface PhaseMapCanvasProps {
  imageUrl: string;
  lots: Lot[];
  selectedLot: Lot | null;
  onSelectLot: (lot: Lot | null) => void;
  onBoundaryComplete: (points: Coordinate[]) => void;
  onBoundaryUpdate?: (lotId: number, points: Coordinate[]) => Promise<void>;
  colorMode?: 'status' | 'builder'; // Color mode for lots
  builders?: any[]; // Builder data for color mapping
  streetNames?: Array<{ text: string; x: number; y: number }>; // Street name labels
}

const STATUS_COLORS: Record<string, string> = {
  available: '#10B981', // Green
  reserved: '#D4B038', // Artitec Gold
  sold: '#6B7280', // Gray
  unavailable: '#DC2626', // Red
  on_hold: '#F59E0B', // Amber
};

// Predefined color palette for builders
const BUILDER_COLORS = [
  '#3B82F6', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#F59E0B', // Amber
  '#8B5CF6', // Purple
  '#EC4899', // Pink
  '#06B6D4', // Cyan
  '#F97316', // Orange
  '#84CC16', // Lime
  '#6366F1', // Indigo
];

// Generate consistent color for a builder ID
function getBuilderColor(builderId: string | number | undefined): string {
  if (!builderId) return '#9CA3AF'; // Gray for unassigned
  const id = typeof builderId === 'string' ? builderId : String(builderId);
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % BUILDER_COLORS.length;
  return BUILDER_COLORS[index];
}

function PhaseMapImage({
  src,
  width,
  height,
  onImageLoad,
}: {
  src: string;
  width: number;
  height: number;
  onImageLoad?: (scale: number) => void;
}) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      setImage(img);

      // Calculate and report scale
      if (onImageLoad) {
        const scaleX = width / img.width;
        const scaleY = height / img.height;
        const scale = Math.min(scaleX, scaleY);
        onImageLoad(scale);
      }
    };
  }, [src, width, height, onImageLoad]);

  if (!image) return null;

  // Calculate scale to fit image within canvas while maintaining aspect ratio
  const scaleX = width / image.width;
  const scaleY = height / image.height;
  const scale = Math.min(scaleX, scaleY);

  return (
    <KonvaImage
      image={image}
      width={image.width * scale}
      height={image.height * scale}
    />
  );
}

export default function PhaseMapCanvas({
  imageUrl,
  lots,
  selectedLot,
  onSelectLot,
  onBoundaryComplete,
  onBoundaryUpdate,
  colorMode = 'status', // Default to status colors
  builders = [],
  streetNames: initialStreetNames = [],
}: PhaseMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<any>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Coordinate[]>([]);
  const [hoveredLot, setHoveredLot] = useState<Lot | null>(null);
  const [imageScale, setImageScale] = useState(1);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editingLot, setEditingLot] = useState<Lot | null>(null);
  const [editingPoints, setEditingPoints] = useState<Coordinate[]>([]);
  const [draggingVertexIndex, setDraggingVertexIndex] = useState<number | null>(null);
  const [hoveredVertexIndex, setHoveredVertexIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  // New state for enhanced features
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stagePos, setStagePos] = useState({ x: 0, y: 0 });
  const [stageScale, setStageScale] = useState(1);
  const [showCompass, setShowCompass] = useState(true);
  const [showStreetNames, setShowStreetNames] = useState(initialStreetNames.length > 0);
  const [streetNames, setStreetNames] = useState<Array<{ text: string; x: number; y: number }>>(initialStreetNames);
  const [currentColorMode, setCurrentColorMode] = useState<'status' | 'builder'>(colorMode || 'status');

  // Get color for a lot based on current color mode
  const getLotColor = (lot: Lot): string => {
    if (currentColorMode === 'builder') {
      return getBuilderColor(lot.builder_id || lot.builder);
    }
    return STATUS_COLORS[lot.status] || STATUS_COLORS.available;
  };

  // Calculate lot area in square feet (assuming coordinates are in pixels and we have a scale factor)
  const calculateLotArea = (coords: Coordinate[]): number => {
    if (coords.length < 3) return 0;
    let area = 0;
    for (let i = 0; i < coords.length; i++) {
      const j = (i + 1) % coords.length;
      area += coords[i].x * coords[j].y;
      area -= coords[j].x * coords[i].y;
    }
    return Math.abs(area / 2);
  };

  // Get lot dimensions (width x height)
  const getLotDimensions = (coords: Coordinate[]): { width: number; height: number } => {
    if (coords.length === 0) return { width: 0, height: 0 };
    const xs = coords.map(c => c.x);
    const ys = coords.map(c => c.y);
    return {
      width: Math.max(...xs) - Math.min(...xs),
      height: Math.max(...ys) - Math.min(...ys)
    };
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Reset view to default position and zoom
  const resetView = () => {
    setStagePos({ x: 0, y: 0 });
    setStageScale(1);
  };

  // Handle zoom with mouse wheel
  const handleWheel = (e: any) => {
    e.evt.preventDefault();
    const scaleBy = 1.1;
    const stage = e.target.getStage();
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };

    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;
    const clampedScale = Math.max(0.5, Math.min(5, newScale));

    setStageScale(clampedScale);
    setStagePos({
      x: pointer.x - mousePointTo.x * clampedScale,
      y: pointer.y - mousePointTo.y * clampedScale,
    });
  };

  // Toggle color mode
  const toggleColorMode = () => {
    setCurrentColorMode(prev => prev === 'status' ? 'builder' : 'status');
  };

  // Get unique builders from lots for legend
  const getUniqueBuilders = () => {
    const builderMap = new Map();
    lots.forEach(lot => {
      const builderId = lot.builder_id || lot.builder;
      if (builderId && !builderMap.has(builderId)) {
        builderMap.set(builderId, {
          id: builderId,
          name: lot.builder_name || `Builder ${builderId}`,
          color: getBuilderColor(builderId)
        });
      }
    });
    return Array.from(builderMap.values());
  };

  // Handle canvas resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setDimensions({ width, height: width * 0.75 }); // 4:3 aspect ratio
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleStageClick = (e: any) => {
    // Don't handle clicks if in edit mode
    if (isEditMode) {
      return;
    }

    // If clicking on a lot dot, select it (handled by Circle's onClick)
    if (e.target.name() === 'lot-dot') {
      return; // Selection is handled in the Circle's onClick
    }

    // If not drawing, deselect
    if (!isDrawing) {
      onSelectLot(null);
      return;
    }

    // Add point to current drawing
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    const newPoints = [...currentPoints, point];
    setCurrentPoints(newPoints);
  };

  const handleMouseMove = (e: any) => {
    if (isDrawing) {
      const stage = e.target.getStage();
      const point = stage.getPointerPosition();
      setMousePos(point);
    } else {
      setMousePos(null);
    }
  };

  const handleDoubleClick = () => {
    if (isDrawing && currentPoints.length >= 3) {
      // Complete the polygon - convert from canvas space to original image space
      const originalSpacePoints = currentPoints.map((point) => ({
        x: Math.round(point.x / imageScale),
        y: Math.round(point.y / imageScale),
      }));
      onBoundaryComplete(originalSpacePoints);
      setCurrentPoints([]);
      setIsDrawing(false);
    }
  };

  const startDrawing = () => {
    setIsDrawing(true);
    setCurrentPoints([]);
    onSelectLot(null);
  };

  const cancelDrawing = () => {
    setIsDrawing(false);
    setCurrentPoints([]);
  };

  const startEditMode = (lot: Lot) => {
    if (!lot.boundaryCoordinates) return;
    setIsEditMode(true);
    setEditingLot(lot);
    setEditingPoints([...lot.boundaryCoordinates]);
    onSelectLot(lot);
  };

  const cancelEditMode = () => {
    setIsEditMode(false);
    setEditingLot(null);
    setEditingPoints([]);
    setDraggingVertexIndex(null);
    setHoveredVertexIndex(null);
  };

  const saveEditedLot = async () => {
    if (!editingLot || editingPoints.length < 3 || !onBoundaryUpdate) {
      return;
    }

    try {
      const originalSpacePoints = editingPoints.map((point) => ({
        x: Math.round(point.x),
        y: Math.round(point.y),
      }));

      await onBoundaryUpdate(editingLot.id, originalSpacePoints);
      cancelEditMode();
    } catch (error) {
      console.error('Error updating lot:', error);
      alert('Failed to save changes. Please try again.');
    }
  };

  const handleVertexDragStart = (index: number) => {
    setDraggingVertexIndex(index);
  };

  const handleVertexDragMove = (e: any) => {
    if (draggingVertexIndex === null) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    const newPoints = [...editingPoints];
    newPoints[draggingVertexIndex] = {
      x: point.x / imageScale,
      y: point.y / imageScale,
    };
    setEditingPoints(newPoints);
  };

  const handleVertexDragEnd = () => {
    setDraggingVertexIndex(null);
  };

  const handleLineSegmentClick = (e: any, index: number) => {
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();

    const newPoint = {
      x: point.x / imageScale,
      y: point.y / imageScale,
    };

    const newPoints = [...editingPoints];
    newPoints.splice(index + 1, 0, newPoint);
    setEditingPoints(newPoints);
  };

  const handleVertexRightClick = (e: any, index: number) => {
    e.evt.preventDefault();

    if (editingPoints.length <= 3) {
      alert('Cannot remove vertex. A lot must have at least 3 vertices.');
      return;
    }

    const newPoints = [...editingPoints];
    newPoints.splice(index, 1);
    setEditingPoints(newPoints);
  };

  // Convert lot coordinates to flat array for Konva with scaling applied
  const getFlatPoints = (coords: Coordinate[]) => {
    return coords.flatMap((c) => [c.x * imageScale, c.y * imageScale]);
  };

  // Calculate centroid of a polygon
  const getCentroid = (coords: Coordinate[]) => {
    if (coords.length === 0) return { x: 0, y: 0 };
    const sum = coords.reduce(
      (acc, coord) => ({
        x: acc.x + coord.x,
        y: acc.y + coord.y,
      }),
      { x: 0, y: 0 }
    );
    return {
      x: (sum.x / coords.length) * imageScale,
      y: (sum.y / coords.length) * imageScale,
    };
  };

  return (
    <div ref={containerRef} className="relative">
      {/* Top control bar - Fullscreen, Reset, Color Mode */}
      <div className="absolute top-4 left-4 z-20 flex items-center space-x-2">
        {/* Color Mode Toggle */}
        <button
          onClick={toggleColorMode}
          className="px-3 py-2 bg-white/90 backdrop-blur-sm text-gray-700 rounded-lg text-sm font-semibold hover:bg-white shadow-md border border-gray-200 transition-all flex items-center space-x-1"
          title={`Switch to ${currentColorMode === 'status' ? 'Builder' : 'Status'} colors`}
        >
          <span>{currentColorMode === 'status' ? '🎨 Status' : '🏗️ Builder'}</span>
        </button>

        {/* Street Names Toggle */}
        <button
          onClick={() => setShowStreetNames(!showStreetNames)}
          className={`px-3 py-2 rounded-lg text-xs font-semibold shadow-md border transition-all ${
            showStreetNames
              ? 'bg-indigo-500 text-white border-indigo-600'
              : 'bg-white/90 backdrop-blur-sm text-gray-700 border-gray-200'
          }`}
          title="Toggle street name labels"
        >
          📍 Streets
        </button>

        {/* Compass Toggle */}
        <button
          onClick={() => setShowCompass(!showCompass)}
          className={`p-2 rounded-lg text-sm font-semibold shadow-md border transition-all ${
            showCompass
              ? 'bg-blue-500 text-white border-blue-600'
              : 'bg-white/90 backdrop-blur-sm text-gray-700 border-gray-200'
          }`}
          title="Toggle compass"
        >
          <Navigation size={18} />
        </button>

        {/* Reset View */}
        <button
          onClick={resetView}
          className="p-2 bg-white/90 backdrop-blur-sm text-gray-700 rounded-lg text-sm font-semibold hover:bg-white shadow-md border border-gray-200 transition-all"
          title="Reset view (zoom: 100%)"
        >
          <RotateCcw size={18} />
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          className="p-2 bg-white/90 backdrop-blur-sm text-gray-700 rounded-lg text-sm font-semibold hover:bg-white shadow-md border border-gray-200 transition-all"
          title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
        </button>

        {/* Zoom indicator */}
        <div className="px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-semibold shadow-md border border-gray-200">
          {Math.round(stageScale * 100)}%
        </div>
      </div>

      {/* Drawing/Edit controls */}
      {isEditMode ? (
        <div className="mb-4 mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-blue-900">
                Editing lot {editingLot?.lotNumber} ({editingPoints.length} vertices)
              </p>
              <p className="text-xs text-blue-700 mt-1">
                Drag vertices to move • Click boundary lines to add • Right-click vertices to remove
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={saveEditedLot}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-md transition-all"
              >
                Save Changes
              </button>
              <button
                onClick={cancelEditMode}
                className="px-4 py-2 bg-gray-600 text-white rounded-xl text-sm font-semibold hover:bg-gray-700 shadow-md transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : !isDrawing ? (
        <div className="mb-4 mt-16 bg-gradient-to-r from-gold-light/20 to-gold-mid/20 border border-gold-mid rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-1">
                {selectedLot ? `Selected: Lot ${selectedLot.lotNumber}` : 'Ready to plot lot boundaries'}
              </p>
              <p className="text-xs text-gray-600">
                {selectedLot ? 'Edit this lot or click elsewhere to deselect' : 'Click points on the map to create the lot polygon'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {selectedLot && selectedLot.boundaryCoordinates && (
                <button
                  onClick={() => startEditMode(selectedLot)}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                >
                  Edit Lot
                </button>
              )}
              <button
                onClick={startDrawing}
                className="px-4 py-2 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-xl text-sm font-semibold hover:from-gold-deep hover:to-bronze shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Begin Plotting
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-4 mt-16 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-semibold text-green-900">Drawing lot boundary</p>
              <p className="text-xs text-green-700 mt-1">
                Click to add points • Double-click to finish • Min 3 points required
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDoubleClick}
                disabled={currentPoints.length < 3}
                className="px-4 py-2 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all"
              >
                Finish ({currentPoints.length})
              </button>
              <button
                onClick={cancelDrawing}
                className="px-4 py-2 bg-gray-600 text-white rounded-xl text-sm font-semibold hover:bg-gray-700 shadow-md transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Canvas */}
      <div
        className="border-2 border-gray-200 rounded-2xl overflow-hidden bg-gray-100"
        style={{ cursor: hoveredLot ? 'pointer' : 'default' }}
      >
        <Stage
          ref={stageRef}
          width={dimensions.width}
          height={dimensions.height}
          onClick={handleStageClick}
          onDblClick={handleDoubleClick}
          onMouseMove={handleMouseMove}
          onWheel={handleWheel}
          scaleX={stageScale}
          scaleY={stageScale}
          x={stagePos.x}
          y={stagePos.y}
          draggable={!isDrawing && !isEditMode}
          onDragEnd={(e) => {
            setStagePos({ x: e.target.x(), y: e.target.y() });
          }}
        >
          <Layer>
            {/* Background Image */}
            <PhaseMapImage
              src={imageUrl}
              width={dimensions.width}
              height={dimensions.height}
              onImageLoad={setImageScale}
            />

            {/* Existing Lots */}
            {imageScale > 0 &&
              lots.map((lot) => {
                if (!lot.boundaryCoordinates || lot.boundaryCoordinates.length < 3) {
                  return null;
                }

                const isSelected = selectedLot?.id === lot.id;
                const isHovered = hoveredLot?.id === lot.id;
                const color = getLotColor(lot);
                const centroid = getCentroid(lot.boundaryCoordinates);

                return (
                  <React.Fragment key={lot.id}>
                    {/* Lot Dot/Circle */}
                    <Circle
                      name="lot-dot"
                      lotId={lot.id}
                      x={centroid.x}
                      y={centroid.y}
                      radius={isSelected ? 16 : isHovered ? 14 : 10}
                      fill={color}
                      stroke={isHovered || isSelected ? '#ffffff' : '#1F2937'}
                      strokeWidth={isSelected ? 4 : isHovered ? 3 : 2}
                      shadowColor="#000000"
                      shadowBlur={isHovered || isSelected ? 15 : 8}
                      shadowOpacity={0.6}
                      onMouseEnter={() => setHoveredLot(lot)}
                      onMouseLeave={() => setHoveredLot(null)}
                      onClick={() => onSelectLot(lot)}
                    />

                    {/* Lot Number Label */}
                    {(() => {
                      const area = calculateLotArea(lot.boundaryCoordinates);
                      const dimensions = getLotDimensions(lot.boundaryCoordinates);
                      const showDetails = isHovered || isSelected;

                      return (
                        <>
                          <Text
                            x={centroid.x}
                            y={centroid.y - (showDetails ? 30 : 20)}
                            offsetX={0}
                            offsetY={0}
                            align="center"
                            verticalAlign="middle"
                            text={lot.lotNumber}
                            fontSize={isHovered || isSelected ? 16 : 14}
                            fontStyle="bold"
                            fontFamily="Arial, sans-serif"
                            fill={isHovered || isSelected ? '#1F2937' : '#4B5563'}
                            stroke="#ffffff"
                            strokeWidth={3}
                            shadowColor="#000000"
                            shadowBlur={4}
                            shadowOpacity={0.5}
                            listening={false}
                          />
                          {showDetails && lot.sqft && (
                            <Text
                              x={centroid.x}
                              y={centroid.y - 10}
                              align="center"
                              text={`${lot.sqft.toLocaleString()} sqft`}
                              fontSize={11}
                              fontStyle="normal"
                              fontFamily="Arial, sans-serif"
                              fill="#1F2937"
                              stroke="#ffffff"
                              strokeWidth={3}
                              shadowColor="#000000"
                              shadowBlur={4}
                              shadowOpacity={0.5}
                              listening={false}
                            />
                          )}
                          {showDetails && dimensions.width > 0 && (
                            <Text
                              x={centroid.x}
                              y={centroid.y + 5}
                              align="center"
                              text={`${Math.round(dimensions.width)} × ${Math.round(dimensions.height)}`}
                              fontSize={10}
                              fontStyle="normal"
                              fontFamily="Arial, sans-serif"
                              fill="#6B7280"
                              stroke="#ffffff"
                              strokeWidth={3}
                              shadowColor="#000000"
                              shadowBlur={4}
                              shadowOpacity={0.5}
                              listening={false}
                            />
                          )}
                        </>
                      );
                    })()}
                  </React.Fragment>
                );
              })}

            {/* Current Drawing */}
            {isDrawing && currentPoints.length > 0 && (
              <>
                {/* Point markers only - no connecting lines */}
                {currentPoints.map((point, index) => (
                  <Circle
                    key={index}
                    x={point.x}
                    y={point.y}
                    radius={6}
                    fill="#D4B038"
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    shadowColor="#000000"
                    shadowBlur={4}
                    shadowOpacity={0.5}
                  />
                ))}
              </>
            )}

            {/* Edit Mode - Draggable Vertices */}
            {isEditMode && editingLot && editingPoints.length > 0 && (
              <>

                {editingPoints.map((point, index) => {
                  const isHovered = hoveredVertexIndex === index;
                  const canDelete = editingPoints.length > 3;
                  return (
                    <Circle
                      key={index}
                      x={point.x * imageScale}
                      y={point.y * imageScale}
                      radius={isHovered ? 10 : 8}
                      fill={isHovered && canDelete ? '#EF4444' : '#3B82F6'}
                      stroke={isHovered && canDelete ? '#DC2626' : '#1E40AF'}
                      strokeWidth={isHovered ? 3 : 2}
                      draggable
                      onDragStart={() => handleVertexDragStart(index)}
                      onDragMove={handleVertexDragMove}
                      onDragEnd={handleVertexDragEnd}
                      onContextMenu={(e) => handleVertexRightClick(e, index)}
                      shadowColor="#000000"
                      shadowBlur={isHovered ? 8 : 5}
                      shadowOpacity={0.5}
                      onMouseEnter={(e) => {
                        setHoveredVertexIndex(index);
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'grab';
                      }}
                      onMouseLeave={(e) => {
                        setHoveredVertexIndex(null);
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'default';
                      }}
                    />
                  );
                })}

                {editingPoints.map((point, index) => (
                  <Text
                    key={`label-${index}`}
                    x={point.x * imageScale}
                    y={point.y * imageScale - 20}
                    text={`${index + 1}`}
                    fontSize={12}
                    fontStyle="bold"
                    fill="#1E40AF"
                    align="center"
                    listening={false}
                  />
                ))}
              </>
            )}

            {/* Street Name Labels */}
            {showStreetNames && streetNames.length > 0 && (
              <>
                {streetNames.map((street, index) => (
                  <Group key={index} x={street.x * imageScale} y={street.y * imageScale}>
                    {/* Background for street name */}
                    <Text
                      text={street.text}
                      fontSize={14}
                      fontStyle="bold"
                      fontFamily="Arial, sans-serif"
                      fill="#1E40AF"
                      stroke="#ffffff"
                      strokeWidth={4}
                      shadowColor="#000000"
                      shadowBlur={6}
                      shadowOpacity={0.6}
                      align="center"
                      listening={false}
                    />
                  </Group>
                ))}
              </>
            )}

            {/* Compass/Direction Indicator */}
            {showCompass && (
              <Group x={dimensions.width - 60} y={60}>
                {/* Compass background circle */}
                <Circle
                  radius={35}
                  fill="white"
                  opacity={0.9}
                  shadowColor="black"
                  shadowBlur={10}
                  shadowOpacity={0.3}
                />

                {/* North arrow */}
                <Arrow
                  points={[0, 10, 0, -20]}
                  pointerLength={8}
                  pointerWidth={8}
                  fill="#DC2626"
                  stroke="#DC2626"
                  strokeWidth={2}
                  shadowColor="black"
                  shadowBlur={2}
                  shadowOpacity={0.5}
                />

                {/* South marker */}
                <Line
                  points={[0, 15, 0, 25]}
                  stroke="#6B7280"
                  strokeWidth={3}
                />

                {/* N label */}
                <Text
                  x={0}
                  y={-30}
                  text="N"
                  fontSize={16}
                  fontStyle="bold"
                  fill="#DC2626"
                  align="center"
                  offsetX={6}
                  listening={false}
                />

                {/* E, W, S labels */}
                <Text x={20} y={-5} text="E" fontSize={12} fill="#6B7280" listening={false} />
                <Text x={-25} y={-5} text="W" fontSize={12} fill="#6B7280" listening={false} />
                <Text x={-3} y={25} text="S" fontSize={12} fill="#6B7280" listening={false} />
              </Group>
            )}
          </Layer>
        </Stage>
      </div>

      {/* Dynamic Legend */}
      <div className="mt-4 bg-gray-50 border border-gray-200 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
            Legend {currentColorMode === 'builder' ? '- Builders' : '- Status'}
          </p>

          {currentColorMode === 'status' ? (
            <div className="flex items-center flex-wrap gap-4">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-500 rounded shadow-sm border border-green-600"></div>
                <span className="text-sm text-gray-700">Available</span>
              </div>
              <div className="flex items-center space-x-2">
                <div
                  className="w-5 h-5 bg-gold-mid rounded shadow-sm border border-gold-deep"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.4) 4px, rgba(255,255,255,0.4) 8px)',
                  }}
                ></div>
                <span className="text-sm text-gray-700">Reserved</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-gray-500 rounded shadow-sm border border-gray-600"></div>
                <span className="text-sm text-gray-700">Sold</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-red-600 rounded shadow-sm border border-red-700"></div>
                <span className="text-sm text-gray-700">Unavailable</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-amber-500 rounded shadow-sm border border-amber-600"></div>
                <span className="text-sm text-gray-700">On Hold</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center flex-wrap gap-4">
              {getUniqueBuilders().length > 0 ? (
                getUniqueBuilders().map((builder) => (
                  <div key={builder.id} className="flex items-center space-x-2">
                    <div
                      className="w-5 h-5 rounded shadow-sm border-2"
                      style={{
                        backgroundColor: builder.color,
                        borderColor: builder.color,
                      }}
                    ></div>
                    <span className="text-sm text-gray-700">{builder.name}</span>
                  </div>
                ))
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 bg-gray-400 rounded shadow-sm border border-gray-500"></div>
                  <span className="text-sm text-gray-500 italic">No builders assigned yet</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
