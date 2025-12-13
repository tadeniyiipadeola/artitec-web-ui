'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

type PropertyType = 'single_family' | 'townhome' | 'condo' | 'multi_family' | 'land';
type PropertyStatus = 'active' | 'coming_soon' | 'off_market';

interface PropertyFormData {
  // Basic Information
  title: string;
  propertyType: PropertyType;
  status: PropertyStatus;

  // Location
  address: string;
  city: string;
  state: string;
  zipCode: string;
  community?: string;

  // Specifications
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  lotSize?: number;
  yearBuilt?: number;

  // Details
  description: string;
  features: string[];
  amenities: string[];

  // Images
  images: string[];
  virtualTourUrl?: string;

  // Additional
  parkingSpaces?: number;
  garageSpaces?: number;
  hoaFee?: number;
  propertyTax?: number;

  // Availability
  availableDate?: string;
  moveInReady: boolean;
}

const COMMON_FEATURES = [
  'Hardwood Floors',
  'Granite Countertops',
  'Stainless Steel Appliances',
  'Walk-in Closet',
  'Energy Efficient Windows',
  'High Ceilings',
  'Open Floor Plan',
  'Fireplace',
  'Updated Kitchen',
  'Updated Bathrooms',
  'Smart Home Features',
  'Crown Molding'
];

const COMMON_AMENITIES = [
  'Swimming Pool',
  'Fitness Center',
  'Clubhouse',
  'Playground',
  'Tennis Courts',
  'Walking Trails',
  'Dog Park',
  'Gated Community',
  'Security',
  'Covered Parking',
  'Storage Units',
  'EV Charging Stations'
];

export default function NewPropertyPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<PropertyFormData>({
    title: '',
    propertyType: 'single_family',
    status: 'active',
    address: '',
    city: '',
    state: 'TX',
    zipCode: '',
    community: '',
    price: 0,
    beds: 3,
    baths: 2,
    sqft: 0,
    lotSize: 0,
    yearBuilt: new Date().getFullYear(),
    description: '',
    features: [],
    amenities: [],
    images: [],
    virtualTourUrl: '',
    parkingSpaces: 2,
    garageSpaces: 2,
    hoaFee: 0,
    propertyTax: 0,
    availableDate: '',
    moveInReady: true
  });

  const handleInputChange = (field: keyof PropertyFormData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleFeature = (feature: string) => {
    if (formData.features.includes(feature)) {
      setFormData({ ...formData, features: formData.features.filter(f => f !== feature) });
    } else {
      setFormData({ ...formData, features: [...formData.features, feature] });
    }
  };

  const toggleAmenity = (amenity: string) => {
    if (formData.amenities.includes(amenity)) {
      setFormData({ ...formData, amenities: formData.amenities.filter(a => a !== amenity) });
    } else {
      setFormData({ ...formData, amenities: [...formData.amenities, amenity] });
    }
  };

  const handleSubmit = () => {
    console.log('Creating property:', formData);
    // In a real app, this would send an API request
    alert('Property created successfully!');
    router.push('/homefeed/builder/properties');
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', formData);
    alert('Draft saved successfully!');
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.title && formData.address && formData.city && formData.zipCode;
      case 2:
        return formData.price > 0 && formData.sqft > 0;
      case 3:
        return formData.description.length >= 100;
      case 4:
        return true; // Images are optional
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Basic Information</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g., The Madison - Plan 2847"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Type *</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => handleInputChange('propertyType', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="single_family">Single Family Home</option>
                  <option value="townhome">Townhome</option>
                  <option value="condo">Condo</option>
                  <option value="multi_family">Multi-Family</option>
                  <option value="land">Land</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status *</label>
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="coming_soon">Coming Soon</option>
                  <option value="off_market">Off Market</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Street Address *</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="e.g., 2847 Highland Ridge Pkwy"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="e.g., Frisco"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                <select
                  value={formData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="TX">Texas</option>
                  <option value="CA">California</option>
                  <option value="FL">Florida</option>
                  <option value="NY">New York</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code *</label>
                <input
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) => handleInputChange('zipCode', e.target.value)}
                  placeholder="e.g., 75034"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Community (Optional)</label>
              <input
                type="text"
                value={formData.community}
                onChange={(e) => handleInputChange('community', e.target.value)}
                placeholder="e.g., Highland Ridge Estates"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Property Specifications</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
              <div className="relative">
                <span className="absolute left-4 top-2.5 text-gray-500">$</span>
                <input
                  type="number"
                  value={formData.price || ''}
                  onChange={(e) => handleInputChange('price', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 450000"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms *</label>
                <input
                  type="number"
                  value={formData.beds}
                  onChange={(e) => handleInputChange('beds', parseInt(e.target.value) || 0)}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms *</label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.baths}
                  onChange={(e) => handleInputChange('baths', parseFloat(e.target.value) || 0)}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Square Feet *</label>
                <input
                  type="number"
                  value={formData.sqft || ''}
                  onChange={(e) => handleInputChange('sqft', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 2500"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Lot Size (sq ft)</label>
                <input
                  type="number"
                  value={formData.lotSize || ''}
                  onChange={(e) => handleInputChange('lotSize', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 7500"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year Built</label>
                <input
                  type="number"
                  value={formData.yearBuilt || ''}
                  onChange={(e) => handleInputChange('yearBuilt', parseInt(e.target.value) || 0)}
                  placeholder="e.g., 2024"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Parking Spaces</label>
                <input
                  type="number"
                  value={formData.parkingSpaces || ''}
                  onChange={(e) => handleInputChange('parkingSpaces', parseInt(e.target.value) || 0)}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Garage Spaces</label>
                <input
                  type="number"
                  value={formData.garageSpaces || ''}
                  onChange={(e) => handleInputChange('garageSpaces', parseInt(e.target.value) || 0)}
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">HOA Fee (monthly)</label>
                <div className="relative">
                  <span className="absolute left-4 top-2.5 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.hoaFee || ''}
                    onChange={(e) => handleInputChange('hoaFee', parseInt(e.target.value) || 0)}
                    placeholder="e.g., 150"
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property Tax (annual)</label>
                <div className="relative">
                  <span className="absolute left-4 top-2.5 text-gray-500">$</span>
                  <input
                    type="number"
                    value={formData.propertyTax || ''}
                    onChange={(e) => handleInputChange('propertyTax', parseInt(e.target.value) || 0)}
                    placeholder="e.g., 8500"
                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Available Date</label>
                <input
                  type="date"
                  value={formData.availableDate}
                  onChange={(e) => handleInputChange('availableDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center pt-8">
                <input
                  type="checkbox"
                  checked={formData.moveInReady}
                  onChange={(e) => handleInputChange('moveInReady', e.target.checked)}
                  className="w-4 h-4 text-amber-600 rounded focus:ring-amber-500"
                />
                <label className="ml-2 text-sm font-medium text-gray-700">Move-in Ready</label>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Property Details</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description * (minimum 100 characters)
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Provide a detailed description of the property, its unique features, and what makes it special..."
                rows={8}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                {formData.description.length} / 100 characters minimum
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Interior Features</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {COMMON_FEATURES.map((feature) => (
                  <button
                    key={feature}
                    type="button"
                    onClick={() => toggleFeature(feature)}
                    className={`px-4 py-2 rounded-lg border transition-all text-sm font-medium ${
                      formData.features.includes(feature)
                        ? 'bg-amber-500 border-amber-600 text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-amber-500'
                    }`}
                  >
                    {feature}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Community Amenities</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {COMMON_AMENITIES.map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-4 py-2 rounded-lg border transition-all text-sm font-medium ${
                      formData.amenities.includes(amenity)
                        ? 'bg-amber-500 border-amber-600 text-white'
                        : 'bg-white border-gray-300 text-gray-700 hover:border-amber-500'
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Images & Media</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Images</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-amber-500 transition-colors cursor-pointer">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PNG, JPG up to 10MB (max 20 images)</p>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Upload high-quality images showcasing the property's best features
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Virtual Tour URL (Optional)</label>
              <input
                type="url"
                value={formData.virtualTourUrl}
                onChange={(e) => handleInputChange('virtualTourUrl', e.target.value)}
                placeholder="https://example.com/virtual-tour"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Provide a link to a 3D virtual tour or video walkthrough
              </p>
            </div>

            {formData.images.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Uploaded Images ({formData.images.length})
                </label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                  {formData.images.map((image, index) => (
                    <div key={index} className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <img src={image} alt={`Property ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Review & Publish</h2>

            <div className="bg-gray-50 rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Property Information</h3>
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-gray-900">{formData.title || 'No title'}</p>
                    <p className="text-sm text-gray-600">
                      {formData.address}, {formData.city}, {formData.state} {formData.zipCode}
                    </p>
                    {formData.community && (
                      <p className="text-sm text-gray-600">{formData.community}</p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Price & Specifications</h3>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-amber-600">
                      ${formData.price.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-600">
                      {formData.beds} beds • {formData.baths} baths • {formData.sqft.toLocaleString()} sq ft
                    </p>
                    {formData.lotSize && (
                      <p className="text-sm text-gray-600">
                        Lot: {formData.lotSize.toLocaleString()} sq ft
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Description</h3>
                <p className="text-sm text-gray-700 line-clamp-3">
                  {formData.description || 'No description provided'}
                </p>
              </div>

              {formData.features.length > 0 && (
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">
                    Features ({formData.features.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {formData.amenities.length > 0 && (
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">
                    Amenities ({formData.amenities.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Additional Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Type:</span>{' '}
                    <span className="font-medium text-gray-900">
                      {formData.propertyType.replace('_', ' ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Status:</span>{' '}
                    <span className="font-medium text-gray-900">
                      {formData.status.replace('_', ' ')}
                    </span>
                  </div>
                  {formData.yearBuilt && (
                    <div>
                      <span className="text-gray-600">Year Built:</span>{' '}
                      <span className="font-medium text-gray-900">{formData.yearBuilt}</span>
                    </div>
                  )}
                  {formData.garageSpaces && (
                    <div>
                      <span className="text-gray-600">Garage:</span>{' '}
                      <span className="font-medium text-gray-900">{formData.garageSpaces} spaces</span>
                    </div>
                  )}
                  {formData.hoaFee && formData.hoaFee > 0 && (
                    <div>
                      <span className="text-gray-600">HOA Fee:</span>{' '}
                      <span className="font-medium text-gray-900">${formData.hoaFee}/month</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-600">Move-in Ready:</span>{' '}
                    <span className="font-medium text-gray-900">
                      {formData.moveInReady ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h4 className="text-sm font-semibold text-blue-900 mb-1">Ready to publish?</h4>
                  <p className="text-sm text-blue-700">
                    Your property will be visible to all buyers on Artitec immediately after publishing.
                    You can always edit or unpublish it later.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/homefeed/builder/properties')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Add New Property</h1>
                <p className="text-sm text-gray-600">Step {currentStep} of 5</p>
              </div>
            </div>
            <button
              onClick={handleSaveDraft}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Save Draft
            </button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {[1, 2, 3, 4, 5].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                      step === currentStep
                        ? 'bg-amber-500 text-white'
                        : step < currentStep
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {step < currentStep ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      step
                    )}
                  </div>
                  <span className="text-xs text-gray-600 mt-2">
                    {step === 1 && 'Basic Info'}
                    {step === 2 && 'Specs'}
                    {step === 3 && 'Details'}
                    {step === 4 && 'Media'}
                    {step === 5 && 'Review'}
                  </span>
                </div>
                {step < 5 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step < currentStep ? 'bg-green-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {renderStep()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className="px-6 py-2 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          <div className="flex space-x-3">
            {currentStep < 5 ? (
              <button
                onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
                disabled={!isStepValid(currentStep)}
                className="px-6 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-semibold rounded-lg hover:from-amber-600 hover:to-amber-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Publish Property</span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
