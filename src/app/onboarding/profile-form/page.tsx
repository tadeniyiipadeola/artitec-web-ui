'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function ProfileFormPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Common fields
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  // Buyer-specific fields
  const [budgetMin, setBudgetMin] = useState('');
  const [budgetMax, setBudgetMax] = useState('');
  const [timeline, setTimeline] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [financingStatus, setFinancingStatus] = useState('');

  // Builder-specific fields
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [yearsInBusiness, setYearsInBusiness] = useState('');

  // Community-specific fields
  const [communityName, setCommunityName] = useState('');
  const [hoaFee, setHoaFee] = useState('');
  const [totalHomes, setTotalHomes] = useState('');

  // Sales Rep-specific fields
  const [title, setTitle] = useState('');
  const [employerType, setEmployerType] = useState('');

  const userRole = user?.role || 'buyer';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Build profile data based on role
      let profileData: any = {
        display_name: displayName,
        bio,
        phone,
        city,
        state,
      };

      // Add role-specific fields
      if (userRole === 'buyer') {
        profileData = {
          ...profileData,
          budget_min: parseInt(budgetMin),
          budget_max: parseInt(budgetMax),
          timeline,
          bedrooms_min: parseInt(bedrooms),
          financing_status: financingStatus,
        };
      } else if (userRole === 'builder') {
        profileData = {
          ...profileData,
          company_name: companyName,
          website,
          license_number: licenseNumber,
          years_in_business: parseInt(yearsInBusiness),
        };
      } else if (userRole === 'community') {
        profileData = {
          ...profileData,
          name: communityName,
          hoa_fee_monthly: parseFloat(hoaFee),
          total_homes: parseInt(totalHomes),
        };
      } else if (userRole === 'salesrep') {
        profileData = {
          ...profileData,
          title,
          employer_type: employerType,
        };
      }

      // TODO: Implement actual API call
      const response = await fetch('/api/auth/onboarding/complete-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        throw new Error('Failed to create profile');
      }

      // Redirect to appropriate homefeed based on role
      const roleRoutes: Record<string, string> = {
        buyer: '/homefeed/buyer',
        builder: '/homefeed/builder',
        community: '/homefeed/community',
        salesrep: '/homefeed/sales',
        admin: '/homefeed/admin',
      };

      router.push(roleRoutes[userRole] || '/homefeed');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 mb-6">
            <span className="text-3xl font-bold text-white">A</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Your Profile
          </h1>
          <p className="text-lg text-gray-600">
            Tell us a bit more about yourself to get started
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-500 text-white font-semibold">
              ✓
            </div>
            <span className="ml-3 text-sm font-medium text-gray-500">Choose Role & Plan</span>
          </div>
          <div className="mx-4 w-16 h-1 bg-amber-600"></div>
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-600 text-white font-semibold">
              2
            </div>
            <span className="ml-3 text-sm font-medium text-gray-900">Complete Profile</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-8 rounded-lg bg-red-50 border border-red-200 p-4">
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/* Common Fields */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">
              Basic Information
            </h2>

            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 mb-2">
                Display Name *
              </label>
              <input
                id="displayName"
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                placeholder="How should we call you?"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                Bio
              </label>
              <textarea
                id="bio"
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all resize-none"
                placeholder="Tell us about yourself..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="Houston"
                />
              </div>
            </div>

            <div>
              <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                State *
              </label>
              <select
                id="state"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
              >
                <option value="">Select a state</option>
                <option value="TX">Texas</option>
                <option value="CA">California</option>
                <option value="FL">Florida</option>
                <option value="NY">New York</option>
                {/* Add more states as needed */}
              </select>
            </div>
          </div>

          {/* Buyer-Specific Fields */}
          {userRole === 'buyer' && (
            <div className="space-y-6 pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">
                Home Preferences
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="budgetMin" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Min *
                  </label>
                  <input
                    id="budgetMin"
                    type="number"
                    required
                    value={budgetMin}
                    onChange={(e) => setBudgetMin(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="250000"
                  />
                </div>

                <div>
                  <label htmlFor="budgetMax" className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Max *
                  </label>
                  <input
                    id="budgetMax"
                    type="number"
                    required
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="500000"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-2">
                  Purchase Timeline *
                </label>
                <select
                  id="timeline"
                  required
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                >
                  <option value="">Select timeline</option>
                  <option value="immediately">Immediately</option>
                  <option value="0-3_months">0-3 months</option>
                  <option value="3-6_months">3-6 months</option>
                  <option value="6-12_months">6-12 months</option>
                  <option value="12+_months">12+ months</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="bedrooms" className="block text-sm font-medium text-gray-700 mb-2">
                    Min Bedrooms *
                  </label>
                  <input
                    id="bedrooms"
                    type="number"
                    required
                    min="1"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="3"
                  />
                </div>

                <div>
                  <label htmlFor="financingStatus" className="block text-sm font-medium text-gray-700 mb-2">
                    Financing Status *
                  </label>
                  <select
                    id="financingStatus"
                    required
                    value={financingStatus}
                    onChange={(e) => setFinancingStatus(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  >
                    <option value="">Select status</option>
                    <option value="cash">Cash</option>
                    <option value="pre_approved">Pre-approved</option>
                    <option value="not_pre_approved">Not pre-approved</option>
                    <option value="exploring">Exploring options</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Builder-Specific Fields */}
          {userRole === 'builder' && (
            <div className="space-y-6 pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">
                Company Information
              </h2>

              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  id="companyName"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="Your Company Name"
                />
              </div>

              <div>
                <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  id="website"
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="https://yourcompany.com"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700 mb-2">
                    License Number
                  </label>
                  <input
                    id="licenseNumber"
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="License #"
                  />
                </div>

                <div>
                  <label htmlFor="yearsInBusiness" className="block text-sm font-medium text-gray-700 mb-2">
                    Years in Business
                  </label>
                  <input
                    id="yearsInBusiness"
                    type="number"
                    min="0"
                    value={yearsInBusiness}
                    onChange={(e) => setYearsInBusiness(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="10"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Community-Specific Fields */}
          {userRole === 'community' && (
            <div className="space-y-6 pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">
                Community Information
              </h2>

              <div>
                <label htmlFor="communityName" className="block text-sm font-medium text-gray-700 mb-2">
                  Community Name *
                </label>
                <input
                  id="communityName"
                  type="text"
                  required
                  value={communityName}
                  onChange={(e) => setCommunityName(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="Community Name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="hoaFee" className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly HOA Fee
                  </label>
                  <input
                    id="hoaFee"
                    type="number"
                    step="0.01"
                    value={hoaFee}
                    onChange={(e) => setHoaFee(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="150.00"
                  />
                </div>

                <div>
                  <label htmlFor="totalHomes" className="block text-sm font-medium text-gray-700 mb-2">
                    Total Homes
                  </label>
                  <input
                    id="totalHomes"
                    type="number"
                    min="0"
                    value={totalHomes}
                    onChange={(e) => setTotalHomes(e.target.value)}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                    placeholder="500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Sales Rep-Specific Fields */}
          {userRole === 'salesrep' && (
            <div className="space-y-6 pt-6 border-t border-gray-200">
              <h2 className="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">
                Professional Information
              </h2>

              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title *
                </label>
                <input
                  id="title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                  placeholder="Sales Representative"
                />
              </div>

              <div>
                <label htmlFor="employerType" className="block text-sm font-medium text-gray-700 mb-2">
                  Employer Type *
                </label>
                <select
                  id="employerType"
                  required
                  value={employerType}
                  onChange={(e) => setEmployerType(e.target.value)}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all"
                >
                  <option value="">Select employer type</option>
                  <option value="builder">Builder</option>
                  <option value="community">Community</option>
                  <option value="independent">Independent</option>
                </select>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Completing...
                </div>
              ) : (
                'Complete Profile & Get Started →'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
