'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface Preferences {
  // Budget
  budgetMin: number;
  budgetMax: number;

  // Property Details
  bedrooms: number;
  bathrooms: number;
  minSquareFeet?: number;
  maxSquareFeet?: number;
  propertyTypes: string[];

  // Location
  preferredCities: string[];
  preferredZipCodes: string[];
  maxCommuteTime?: number;

  // Features & Amenities
  mustHaveFeatures: string[];
  niceToHaveFeatures: string[];

  // Timeline
  timeline: string;
  preApproved: boolean;

  // Notifications
  emailNotifications: boolean;
  pushNotifications: boolean;
  dailyDigest: boolean;
  instantAlerts: boolean;
}

export default function PreferencesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [preferences, setPreferences] = useState<Preferences>({
    budgetMin: 0,
    budgetMax: 0,
    bedrooms: 3,
    bathrooms: 2,
    propertyTypes: ['single_family'],
    preferredCities: [],
    preferredZipCodes: [],
    mustHaveFeatures: [],
    niceToHaveFeatures: [],
    timeline: '3-6_months',
    preApproved: false,
    emailNotifications: true,
    pushNotifications: true,
    dailyDigest: false,
    instantAlerts: true,
  });

  const propertyTypeOptions = [
    { value: 'single_family', label: 'Single Family Home' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'condo', label: 'Condo' },
    { value: 'multi_family', label: 'Multi-Family' },
  ];

  const featureOptions = [
    'Pool', 'Garage', 'Fireplace', 'Hardwood Floors', 'Updated Kitchen',
    'Master Suite', 'Walk-in Closet', 'Home Office', 'Backyard',
    'Central AC', 'Smart Home', 'Energy Efficient', 'New Construction',
    'Corner Lot', 'Cul-de-sac', 'HOA', 'Gated Community',
  ];

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (user.role !== 'buyer') {
      router.push(`/homefeed/${user.role}`);
      return;
    }

    loadPreferences();
  }, [user, router]);

  const loadPreferences = async () => {
    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/buyer/preferences', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to load preferences');
      }

      const data = await response.json();
      setPreferences(data);
    } catch (err) {
      console.error('Error loading preferences:', err);
      // Use mock data for now
      setPreferences({
        budgetMin: 300000,
        budgetMax: 500000,
        bedrooms: 3,
        bathrooms: 2,
        minSquareFeet: 1500,
        maxSquareFeet: 3000,
        propertyTypes: ['single_family', 'townhouse'],
        preferredCities: ['Austin', 'Round Rock', 'Cedar Park'],
        preferredZipCodes: ['78701', '78664', '78613'],
        maxCommuteTime: 30,
        mustHaveFeatures: ['Garage', 'Central AC', 'Backyard'],
        niceToHaveFeatures: ['Pool', 'Updated Kitchen', 'Hardwood Floors'],
        timeline: '3-6_months',
        preApproved: true,
        emailNotifications: true,
        pushNotifications: true,
        dailyDigest: false,
        instantAlerts: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    setSuccess('');

    try {
      // TODO: Replace with actual API call
      const response = await fetch('/api/buyer/preferences', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (!response.ok) {
        throw new Error('Failed to save preferences');
      }

      setSuccess('Preferences saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save preferences');
    } finally {
      setIsSaving(false);
    }
  };

  const togglePropertyType = (type: string) => {
    setPreferences(prev => ({
      ...prev,
      propertyTypes: prev.propertyTypes.includes(type)
        ? prev.propertyTypes.filter(t => t !== type)
        : [...prev.propertyTypes, type],
    }));
  };

  const toggleFeature = (feature: string, type: 'must' | 'nice') => {
    if (type === 'must') {
      setPreferences(prev => ({
        ...prev,
        mustHaveFeatures: prev.mustHaveFeatures.includes(feature)
          ? prev.mustHaveFeatures.filter(f => f !== feature)
          : [...prev.mustHaveFeatures, feature],
        niceToHaveFeatures: prev.niceToHaveFeatures.filter(f => f !== feature),
      }));
    } else {
      setPreferences(prev => ({
        ...prev,
        niceToHaveFeatures: prev.niceToHaveFeatures.includes(feature)
          ? prev.niceToHaveFeatures.filter(f => f !== feature)
          : [...prev.niceToHaveFeatures, feature],
        mustHaveFeatures: prev.mustHaveFeatures.filter(f => f !== feature),
      }));
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
          <p className="mt-4 text-gray-600">Loading preferences...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/homefeed/buyer')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Search Preferences</h1>
                <p className="text-sm text-gray-600 mt-1">Customize your property search criteria</p>
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save Preferences'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success/Error Messages */}
        {success && (
          <div className="mb-6 rounded-lg bg-green-50 border border-green-200 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">{success}</p>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-lg bg-red-50 border border-red-200 p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {/* Budget */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Budget Range</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Minimum Price
                </label>
                <input
                  type="number"
                  value={preferences.budgetMin}
                  onChange={(e) => setPreferences({ ...preferences, budgetMin: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="$0"
                />
                <p className="text-xs text-gray-500 mt-1">{formatCurrency(preferences.budgetMin)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maximum Price
                </label>
                <input
                  type="number"
                  value={preferences.budgetMax}
                  onChange={(e) => setPreferences({ ...preferences, budgetMax: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="$0"
                />
                <p className="text-xs text-gray-500 mt-1">{formatCurrency(preferences.budgetMax)}</p>
              </div>
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Property Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Bedrooms
                  </label>
                  <select
                    value={preferences.bedrooms}
                    onChange={(e) => setPreferences({ ...preferences, bedrooms: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}+ Bedrooms</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Minimum Bathrooms
                  </label>
                  <select
                    value={preferences.bathrooms}
                    onChange={(e) => setPreferences({ ...preferences, bathrooms: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}+ Bathrooms</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Min Square Feet (Optional)
                  </label>
                  <input
                    type="number"
                    value={preferences.minSquareFeet || ''}
                    onChange={(e) => setPreferences({ ...preferences, minSquareFeet: parseInt(e.target.value) || undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Any"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Square Feet (Optional)
                  </label>
                  <input
                    type="number"
                    value={preferences.maxSquareFeet || ''}
                    onChange={(e) => setPreferences({ ...preferences, maxSquareFeet: parseInt(e.target.value) || undefined })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="Any"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Types
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {propertyTypeOptions.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => togglePropertyType(type.value)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-colors ${
                        preferences.propertyTypes.includes(type.value)
                          ? 'border-amber-600 bg-amber-50 text-amber-700'
                          : 'border-gray-200 hover:border-amber-300'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Location Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Cities (Comma-separated)
                </label>
                <input
                  type="text"
                  value={preferences.preferredCities.join(', ')}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    preferredCities: e.target.value.split(',').map(c => c.trim()).filter(c => c)
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Austin, Round Rock, Cedar Park"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Zip Codes (Comma-separated)
                </label>
                <input
                  type="text"
                  value={preferences.preferredZipCodes.join(', ')}
                  onChange={(e) => setPreferences({
                    ...preferences,
                    preferredZipCodes: e.target.value.split(',').map(z => z.trim()).filter(z => z)
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="78701, 78664, 78613"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Commute Time (Minutes)
                </label>
                <input
                  type="number"
                  value={preferences.maxCommuteTime || ''}
                  onChange={(e) => setPreferences({ ...preferences, maxCommuteTime: parseInt(e.target.value) || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="Any"
                />
              </div>
            </div>
          </div>

          {/* Features & Amenities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Features & Amenities</h2>
            <p className="text-sm text-gray-600 mb-4">
              Select must-have features and nice-to-have features for your ideal home.
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-red-500 mr-2"></span>
                  Must-Have Features
                </h3>
                <div className="flex flex-wrap gap-2">
                  {featureOptions.map((feature) => (
                    <button
                      key={feature}
                      onClick={() => toggleFeature(feature, 'must')}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        preferences.mustHaveFeatures.includes(feature)
                          ? 'bg-red-100 text-red-700 border-2 border-red-600'
                          : preferences.niceToHaveFeatures.includes(feature)
                          ? 'bg-blue-50 text-blue-600 border-2 border-blue-400'
                          : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                      }`}
                    >
                      {feature}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                  <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>
                  Nice-to-Have Features
                </h3>
                <div className="flex flex-wrap gap-2">
                  {featureOptions.map((feature) => (
                    <button
                      key={feature}
                      onClick={() => toggleFeature(feature, 'nice')}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        preferences.niceToHaveFeatures.includes(feature)
                          ? 'bg-blue-100 text-blue-700 border-2 border-blue-600'
                          : preferences.mustHaveFeatures.includes(feature)
                          ? 'bg-red-50 text-red-600 border-2 border-red-400'
                          : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                      }`}
                    >
                      {feature}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline & Financing */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Timeline & Financing</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Purchase Timeline
                </label>
                <select
                  value={preferences.timeline}
                  onChange={(e) => setPreferences({ ...preferences, timeline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  <option value="immediately">Immediately</option>
                  <option value="0-3_months">0-3 months</option>
                  <option value="3-6_months">3-6 months</option>
                  <option value="6-12_months">6-12 months</option>
                  <option value="12+_months">12+ months</option>
                  <option value="just_browsing">Just browsing</option>
                </select>
              </div>
              <div>
                <label className="flex items-center space-x-2 cursor-pointer p-3 rounded-lg border-2 border-gray-200 hover:border-amber-300 transition-colors">
                  <input
                    type="checkbox"
                    checked={preferences.preApproved}
                    onChange={(e) => setPreferences({ ...preferences, preApproved: e.target.checked })}
                    className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                  />
                  <div className="flex-1">
                    <span className="block text-sm font-medium text-gray-900">Pre-Approved for Financing</span>
                    <span className="block text-xs text-gray-500">This helps sellers take your offers seriously</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Notification Preferences</h2>
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.emailNotifications}
                  onChange={(e) => setPreferences({ ...preferences, emailNotifications: e.target.checked })}
                  className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">Email Notifications</div>
                  <div className="text-xs text-gray-500">Receive property updates via email</div>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.pushNotifications}
                  onChange={(e) => setPreferences({ ...preferences, pushNotifications: e.target.checked })}
                  className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">Push Notifications</div>
                  <div className="text-xs text-gray-500">Get instant alerts on your device</div>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.dailyDigest}
                  onChange={(e) => setPreferences({ ...preferences, dailyDigest: e.target.checked })}
                  className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">Daily Digest</div>
                  <div className="text-xs text-gray-500">Receive a summary of new properties once per day</div>
                </div>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.instantAlerts}
                  onChange={(e) => setPreferences({ ...preferences, instantAlerts: e.target.checked })}
                  className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">Instant Alerts</div>
                  <div className="text-xs text-gray-500">Get notified immediately when matching properties are listed</div>
                </div>
              </label>
            </div>
          </div>

          {/* Save Button (Bottom) */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save All Preferences'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
