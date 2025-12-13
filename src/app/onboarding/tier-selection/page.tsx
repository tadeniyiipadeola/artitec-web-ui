'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import type { UserRole } from '@/types';

interface RoleOption {
  key: UserRole;
  name: string;
  description: string;
  icon: string;
  popular?: boolean;
}

interface TierOption {
  key: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export default function TierSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { user } = useAuth();

  const roles: RoleOption[] = [
    {
      key: 'buyer',
      name: 'Home Buyer',
      description: 'Looking to purchase your dream home',
      icon: '🏠',
      popular: true,
    },
    {
      key: 'builder',
      name: 'Builder',
      description: 'Construction company building new homes',
      icon: '🏗️',
    },
    {
      key: 'community',
      name: 'Community',
      description: 'Manage a residential community',
      icon: '🏘️',
    },
    {
      key: 'salesrep',
      name: 'Sales Representative',
      description: 'Sell homes for builders or communities',
      icon: '💼',
    },
  ];

  const tiers: Record<UserRole, TierOption[]> = {
    buyer: [
      {
        key: 'free',
        name: 'Free',
        price: '$0',
        description: 'Perfect for getting started',
        features: [
          'Browse properties',
          'Save favorites',
          'Schedule tours',
          'Basic search filters',
        ],
      },
      {
        key: 'premium',
        name: 'Premium',
        price: '$9.99/mo',
        description: 'Advanced features for serious buyers',
        features: [
          'Everything in Free',
          'Advanced search filters',
          'Property alerts',
          'Priority tour scheduling',
          'Market insights',
        ],
        recommended: true,
      },
    ],
    builder: [
      {
        key: 'starter',
        name: 'Starter',
        price: '$49/mo',
        description: 'For small builders',
        features: [
          'Up to 25 property listings',
          'Basic analytics',
          'Community profiles',
          'Lead management',
        ],
      },
      {
        key: 'professional',
        name: 'Professional',
        price: '$149/mo',
        description: 'For growing builders',
        features: [
          'Unlimited property listings',
          'Advanced analytics',
          'Multiple communities',
          'CRM integration',
          'Priority support',
        ],
        recommended: true,
      },
      {
        key: 'enterprise',
        name: 'Enterprise',
        price: 'Custom',
        description: 'For large builders',
        features: [
          'Everything in Professional',
          'Custom branding',
          'API access',
          'Dedicated account manager',
          'White-label options',
        ],
      },
    ],
    community: [
      {
        key: 'basic',
        name: 'Basic',
        price: '$29/mo',
        description: 'Essential community management',
        features: [
          'Community profile',
          'Event management',
          'Amenity listings',
          'Basic analytics',
        ],
      },
      {
        key: 'plus',
        name: 'Plus',
        price: '$79/mo',
        description: 'Enhanced community features',
        features: [
          'Everything in Basic',
          'Discussion forums',
          'Resident directory',
          'Advanced analytics',
          'Custom branding',
        ],
        recommended: true,
      },
    ],
    salesrep: [
      {
        key: 'individual',
        name: 'Individual',
        price: '$19/mo',
        description: 'For independent sales reps',
        features: [
          'Lead management',
          'Property assignments',
          'Performance tracking',
          'Client communication',
        ],
      },
      {
        key: 'team',
        name: 'Team',
        price: '$49/mo',
        description: 'For sales teams',
        features: [
          'Everything in Individual',
          'Team collaboration',
          'Advanced reporting',
          'Territory management',
          'Priority support',
        ],
        recommended: true,
      },
    ],
    admin: [],
    communityadmin: [],
  };

  const handleSubmit = async () => {
    if (!selectedRole || !selectedTier) {
      setError('Please select both a role and a plan');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // TODO: Implement actual API call
      const response = await fetch('/api/auth/onboarding/tier-selection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          plan_tier: selectedTier,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save selections');
      }

      // Redirect to profile form
      router.push('/onboarding/profile-form');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save selections');
    } finally {
      setIsLoading(false);
    }
  };

  const currentTiers = selectedRole ? tiers[selectedRole] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 mb-6">
            <span className="text-3xl font-bold text-white">A</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Artitec
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Let's set up your account. First, tell us about yourself and choose a plan that fits your needs.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-600 text-white font-semibold">
              1
            </div>
            <span className="ml-3 text-sm font-medium text-gray-900">Choose Role & Plan</span>
          </div>
          <div className="mx-4 w-16 h-1 bg-gray-300"></div>
          <div className="flex items-center">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-300 text-gray-600 font-semibold">
              2
            </div>
            <span className="ml-3 text-sm font-medium text-gray-500">Complete Profile</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 rounded-lg bg-red-50 border border-red-200 p-4">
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

        {/* Role Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What describes you best?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role) => (
              <button
                key={role.key}
                onClick={() => {
                  setSelectedRole(role.key);
                  setSelectedTier(null);
                }}
                className={`relative p-6 rounded-2xl border-2 transition-all ${
                  selectedRole === role.key
                    ? 'border-amber-600 bg-white shadow-lg'
                    : 'border-gray-200 bg-white hover:border-amber-300 hover:shadow-md'
                }`}
              >
                {role.popular && (
                  <span className="absolute top-3 right-3 bg-amber-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    Popular
                  </span>
                )}
                <div className="text-4xl mb-4">{role.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{role.name}</h3>
                <p className="text-sm text-gray-600">{role.description}</p>
                {selectedRole === role.key && (
                  <div className="absolute top-3 left-3">
                    <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Tier Selection */}
        {selectedRole && currentTiers.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Choose your plan
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {currentTiers.map((tier) => (
                <button
                  key={tier.key}
                  onClick={() => setSelectedTier(tier.key)}
                  className={`relative p-8 rounded-2xl border-2 transition-all text-left ${
                    selectedTier === tier.key
                      ? 'border-amber-600 bg-white shadow-xl scale-105'
                      : 'border-gray-200 bg-white hover:border-amber-300 hover:shadow-lg'
                  } ${tier.recommended ? 'ring-2 ring-amber-300' : ''}`}
                >
                  {tier.recommended && (
                    <span className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Recommended
                    </span>
                  )}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                    <p className="text-3xl font-bold text-amber-600 mt-2">{tier.price}</p>
                    {tier.price !== 'Custom' && tier.price !== '$0' && (
                      <p className="text-sm text-gray-500">per month</p>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-6">{tier.description}</p>
                  <ul className="space-y-3">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {selectedTier === tier.key && (
                    <div className="absolute top-4 left-4">
                      <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={!selectedRole || !selectedTier || isLoading}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? (
              <div className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </div>
            ) : (
              'Continue to Profile Setup →'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
