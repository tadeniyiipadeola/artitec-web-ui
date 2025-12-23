'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Stage, Layer, Image as KonvaImage, Line, Circle, Text } from 'react-konva';
import type { Lot, Coordinate } from '@/types/phases';

interface PhaseMapCanvasProps {
  imageUrl: string;
  lots: Lot[];
  selectedLot: Lot | null;
  onSelectLot: (lot: Lot | null) => void;
  onBoundaryComplete: (points: Coordinate[]) => void;
  onBoundaryUpdate?: (lotId: number, points: Coordinate[]) => Promise<void>;
  colorMode?: 'status' | 'builder'; // New prop for color mode
  builders?: any[]; // Builder data for color mapping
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
}: PhaseMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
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

  // Get color for a lot based on current color mode
  const getLotColor = (lot: Lot): string => {
    if (colorMode === 'builder') {
      return getBuilderColor(lot.builder_id || lot.builder);
    }
    return STATUS_COLORS[lot.status] || STATUS_COLORS.available;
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

    // If clicking on a lot polygon, select it
    if (e.target.name() === 'lot-polygon') {
      const lotId = e.target.attrs.lotId;
      const lot = lots.find((l) => l.id === lotId);
      if (lot) {
        onSelectLot(lot);
        return;
      }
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
      {/* Drawing/Edit controls */}
      {isEditMode ? (
        <div className="mb-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-2xl p-4">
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
        <div className="mb-4 bg-gradient-to-r from-gold-light/20 to-gold-mid/20 border border-gold-mid rounded-2xl p-4">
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
        <div className="mb-4 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-2xl p-4">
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
          width={dimensions.width}
          height={dimensions.height}
          onClick={handleStageClick}
          onDblClick={handleDoubleClick}
          onMouseMove={handleMouseMove}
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

                return (
                  <React.Fragment key={lot.id}>
                    {/* Polygon */}
                    <Line
                      name="lot-polygon"
                      lotId={lot.id}
                      points={getFlatPoints(lot.boundaryCoordinates)}
                      closed
                      fill={color}
                      opacity={isSelected ? 0.7 : isHovered ? 0.6 : 0.4}
                      stroke={isHovered || isSelected ? '#ffffff' : color}
                      strokeWidth={isSelected ? 5 : isHovered ? 4 : 2}
                      dash={lot.status === 'reserved' ? [10, 5] : undefined}
                      shadowColor={isHovered || isSelected ? '#000000' : color}
                      shadowBlur={isHovered || isSelected ? 15 : 5}
                      shadowOpacity={isHovered || isSelected ? 0.6 : 0.3}
                      shadowOffsetX={isHovered || isSelected ? 0 : 2}
                      shadowOffsetY={isHovered || isSelected ? 0 : 2}
                      onMouseEnter={() => setHoveredLot(lot)}
                      onMouseLeave={() => setHoveredLot(null)}
                    />

                    {/* Lot Number Label */}
                    {(() => {
                      const centroid = getCentroid(lot.boundaryCoordinates);
                      return (
                        <Text
                          x={centroid.x}
                          y={centroid.y}
                          offsetX={0}
                          offsetY={0}
                          align="center"
                          verticalAlign="middle"
                          text={lot.lotNumber}
                          fontSize={isHovered || isSelected ? 20 : 16}
                          fontStyle="bold"
                          fontFamily="Arial, sans-serif"
                          fill={isHovered || isSelected ? '#ffffff' : '#1F2937'}
                          stroke={isHovered || isSelected ? '#000000' : '#ffffff'}
                          strokeWidth={isHovered || isSelected ? 3 : 2}
                          shadowColor="#000000"
                          shadowBlur={isHovered || isSelected ? 8 : 4}
                          shadowOpacity={0.8}
                          listening={false}
                        />
                      );
                    })()}
                  </React.Fragment>
                );
              })}

            {/* Current Drawing */}
            {isDrawing && currentPoints.length > 0 && (
              <>
                {/* Lines connecting the points */}
                {currentPoints.length >= 2 && (
                  <Line
                    points={currentPoints.flatMap((p) => [p.x, p.y])}
                    stroke="#D4B038"
                    strokeWidth={3}
                    dash={[5, 5]}
                    listening={false}
                  />
                )}

                {/* Preview line from last point to cursor */}
                {currentPoints.length >= 1 && mousePos && (
                  <Line
                    points={[
                      currentPoints[currentPoints.length - 1].x,
                      currentPoints[currentPoints.length - 1].y,
                      mousePos.x,
                      mousePos.y,
                    ]}
                    stroke="#D4B038"
                    strokeWidth={2}
                    dash={[10, 5]}
                    opacity={0.6}
                    listening={false}
                  />
                )}

                {/* Point markers */}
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
                <Line
                  points={getFlatPoints(editingPoints)}
                  closed
                  fill="#3B82F6"
                  opacity={0.3}
                  stroke="#2563EB"
                  strokeWidth={3}
                />

                {editingPoints.map((point, index) => {
                  const nextPoint = editingPoints[(index + 1) % editingPoints.length];
                  return (
                    <Line
                      key={`segment-${index}`}
                      points={[
                        point.x * imageScale,
                        point.y * imageScale,
                        nextPoint.x * imageScale,
                        nextPoint.y * imageScale,
                      ]}
                      stroke="#60A5FA"
                      strokeWidth={8}
                      opacity={0.3}
                      onClick={(e) => handleLineSegmentClick(e, index)}
                      onMouseEnter={(e) => {
                        e.target.opacity(0.7);
                        e.target.strokeWidth(12);
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'crosshair';
                      }}
                      onMouseLeave={(e) => {
                        e.target.opacity(0.3);
                        e.target.strokeWidth(8);
                        const container = e.target.getStage()?.container();
                        if (container) container.style.cursor = 'default';
                      }}
                    />
                  );
                })}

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
          </Layer>
        </Stage>
      </div>

      {/* Legend */}
      <div className="mt-4 bg-gray-50 border border-gray-200 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide">Legend</p>
          <div className="flex items-center space-x-6">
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
        </div>
      </div>
    </div>
  );
}
