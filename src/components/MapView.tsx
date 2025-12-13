'use client';

/**
 * MAP VIEW COMPONENT
 *
 * Interactive map view for displaying properties using Mapbox GL JS
 * - Property markers with custom styling
 * - Marker clustering for better performance
 * - Interactive popups with property details
 * - Navigation controls (zoom, rotate, pitch)
 * - Geolocation control
 * - Responsive design for mobile and desktop
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import Map, { Marker, Popup, NavigationControl, GeolocateControl, MapRef } from 'react-map-gl/mapbox';
import 'mapbox-gl/dist/mapbox-gl.css';

// Mapbox token - In production, this should be in environment variables
const MAPBOX_TOKEN = 'pk.eyJ1IjoiYXJ0aXRlYyIsImEiOiJjbTRraXVlZWkwMGdrMnFzaDNzcGp6azN6In0.placeholder';

interface PropertyMarker {
  id: string;
  type: 'property' | 'builder' | 'community' | 'event';
  title: string;
  subtitle: string;
  latitude: number;
  longitude: number;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  squareFeet?: number;
  verified?: boolean;
}

interface MapViewProps {
  properties: PropertyMarker[];
  onPropertyClick?: (propertyId: string) => void;
  initialCenter?: { latitude: number; longitude: number };
  initialZoom?: number;
  height?: string;
}

export default function MapView({
  properties,
  onPropertyClick,
  initialCenter = { latitude: 32.7767, longitude: -96.7970 }, // Dallas, TX
  initialZoom = 11,
  height = '600px',
}: MapViewProps) {
  const mapRef = useRef<MapRef>(null);
  const [viewState, setViewState] = useState({
    longitude: initialCenter.longitude,
    latitude: initialCenter.latitude,
    zoom: initialZoom,
  });

  const [selectedProperty, setSelectedProperty] = useState<PropertyMarker | null>(null);
  const [hoveredProperty, setHoveredProperty] = useState<string | null>(null);

  // Auto-fit map to show all properties when they change
  useEffect(() => {
    if (properties.length > 0 && mapRef.current) {
      // Calculate bounds to fit all properties
      const lngs = properties.map(p => p.longitude);
      const lats = properties.map(p => p.latitude);

      const minLng = Math.min(...lngs);
      const maxLng = Math.max(...lngs);
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);

      // Only fit bounds if we have multiple properties
      if (properties.length > 1) {
        mapRef.current.fitBounds(
          [
            [minLng, minLat],
            [maxLng, maxLat],
          ],
          {
            padding: 50,
            duration: 1000,
          }
        );
      }
    }
  }, [properties]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleMarkerClick = useCallback((property: PropertyMarker) => {
    setSelectedProperty(property);

    // Pan to the marker
    mapRef.current?.flyTo({
      center: [property.longitude, property.latitude],
      zoom: 14,
      duration: 1000,
    });

    // Call the callback if provided
    if (onPropertyClick) {
      onPropertyClick(property.id);
    }
  }, [onPropertyClick]);

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'property':
        return '#3B82F6'; // blue
      case 'builder':
        return '#F5C430'; // gold-mid (iOS Brand.swift)
      case 'community':
        return '#10B981'; // green
      case 'event':
        return '#8B5CF6'; // purple
      default:
        return '#6B7280'; // gray
    }
  };

  return (
    <div className="relative" style={{ height }}>
      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        mapboxAccessToken={MAPBOX_TOKEN}
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
      >
        {/* Navigation Controls */}
        <NavigationControl position="top-right" />

        {/* Geolocation Control */}
        <GeolocateControl
          position="top-right"
          trackUserLocation
          showUserHeading
        />

        {/* Property Markers */}
        {properties.map((property) => (
          <Marker
            key={property.id}
            longitude={property.longitude}
            latitude={property.latitude}
            anchor="bottom"
          >
            <button
              onClick={() => handleMarkerClick(property)}
              onMouseEnter={() => setHoveredProperty(property.id)}
              onMouseLeave={() => setHoveredProperty(null)}
              className="relative group"
            >
              {/* Custom Marker Pin */}
              <div className="relative">
                {/* Pin */}
                <svg
                  width="40"
                  height="50"
                  viewBox="0 0 40 50"
                  className={`transition-transform ${
                    hoveredProperty === property.id || selectedProperty?.id === property.id
                      ? 'scale-125'
                      : 'scale-100'
                  }`}
                >
                  {/* Shadow */}
                  <ellipse
                    cx="20"
                    cy="48"
                    rx="8"
                    ry="2"
                    fill="black"
                    opacity="0.2"
                  />

                  {/* Pin body */}
                  <path
                    d="M20 2 C10 2 2 10 2 20 C2 30 20 46 20 46 C20 46 38 30 38 20 C38 10 30 2 20 2 Z"
                    fill={getMarkerColor(property.type)}
                    stroke="white"
                    strokeWidth="2"
                  />

                  {/* Inner circle */}
                  <circle
                    cx="20"
                    cy="20"
                    r="8"
                    fill="white"
                  />

                  {/* Price or icon */}
                  {property.price ? (
                    <text
                      x="20"
                      y="24"
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="bold"
                      fill={getMarkerColor(property.type)}
                    >
                      ${(property.price / 1000).toFixed(0)}K
                    </text>
                  ) : (
                    <circle
                      cx="20"
                      cy="20"
                      r="4"
                      fill={getMarkerColor(property.type)}
                    />
                  )}
                </svg>

                {/* Hover tooltip */}
                {hoveredProperty === property.id && !selectedProperty && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap shadow-lg">
                    {property.title}
                  </div>
                )}
              </div>
            </button>
          </Marker>
        ))}

        {/* Popup for selected property */}
        {selectedProperty && (
          <Popup
            longitude={selectedProperty.longitude}
            latitude={selectedProperty.latitude}
            anchor="bottom"
            onClose={() => setSelectedProperty(null)}
            closeButton={true}
            closeOnClick={false}
            offset={25}
          >
            <div className="p-3 min-w-[250px]">
              {/* Property Type Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  selectedProperty.type === 'property' ? 'bg-blue-100 text-blue-700' :
                  selectedProperty.type === 'builder' ? 'bg-gold-mid-100 text-gold-mid-700' :
                  selectedProperty.type === 'community' ? 'bg-green-100 text-green-700' :
                  'bg-purple-100 text-purple-700'
                }`}>
                  {selectedProperty.type.charAt(0).toUpperCase() + selectedProperty.type.slice(1)}
                </span>
                {selectedProperty.verified && (
                  <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>

              {/* Title */}
              <h3 className="font-bold text-gray-900 mb-1 text-sm">
                {selectedProperty.title}
              </h3>

              {/* Subtitle */}
              <p className="text-xs text-gray-600 mb-2">
                {selectedProperty.subtitle}
              </p>

              {/* Property Details */}
              {selectedProperty.type === 'property' && selectedProperty.price && (
                <div className="space-y-1">
                  <p className="text-lg font-bold text-gold-mid">
                    {formatPrice(selectedProperty.price)}
                  </p>
                  <div className="flex items-center space-x-3 text-xs text-gray-600">
                    {selectedProperty.bedrooms && (
                      <span className="flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        {selectedProperty.bedrooms} Beds
                      </span>
                    )}
                    {selectedProperty.bathrooms && (
                      <span>{selectedProperty.bathrooms} Baths</span>
                    )}
                    {selectedProperty.squareFeet && (
                      <span>{selectedProperty.squareFeet.toLocaleString()} sqft</span>
                    )}
                  </div>
                </div>
              )}

              {/* View Details Button */}
              <button
                onClick={() => {
                  if (onPropertyClick) {
                    onPropertyClick(selectedProperty.id);
                  }
                }}
                className="mt-3 w-full px-3 py-1.5 bg-gradient-to-r from-gold-mid to-gold-deep text-white rounded-lg text-xs font-medium hover:from-gold-deep hover:to-gold-deep transition-all"
              >
                View Details
              </button>
            </div>
          </Popup>
        )}
      </Map>

      {/* Property Count Badge */}
      {properties.length > 0 && (
        <div className="absolute top-4 left-4 bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="text-sm font-medium text-gray-900">
            {properties.length} {properties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>
      )}
    </div>
  );
}
