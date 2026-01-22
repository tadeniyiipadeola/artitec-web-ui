'use client';

/**
 * ROLE SELECTION PAGE - Onboarding Step 2
 * Allows users to select their role after registration
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/customer/AuthContext';
import { onboardingService } from '@/services/api';
import { UserRole } from '@/types/api';
import Image from 'next/image';
import {
  User,
  Hammer,
  Users,
  Coffee,
  Check,
  ShieldCheck,
  Building2,
  UserCog,
  Landmark,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Home,
  TrendingUp,
  Briefcase,
} from 'lucide-react';

type RoleType = 'user' | 'builder' | 'community' | 'corporate';
type PlanType = 'User Free' | 'User Buyer' | 'Builder Pro' | 'Builder Enterprise' | 'Sales Rep' | 'Community Admin' | 'Community Enterprise' | 'Corporate Management';

export default function OnboardingPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeRole, setActiveRole] = useState<RoleType>('user');
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('User Free');
  const [showSalesInput, setShowSalesInput] = useState(false);
  const [showCommunityInput, setShowCommunityInput] = useState(false);
  const [orgId, setOrgId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const switchRole = (role: RoleType) => {
    setActiveRole(role);
    setShowSalesInput(false);
    setShowCommunityInput(false);

    // Auto-select default for each role
    if (role === 'user') {
      setSelectedPlan('User Free');
    } else {
      setSelectedPlan('Builder Pro'); // Reset to a default when switching
    }
  };

  const selectPlan = (plan: PlanType) => {
    setSelectedPlan(plan);
    setShowSalesInput(false);
    setShowCommunityInput(false);
  };

  const handleContinue = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Map selected role to backend role key and form-selection parameters
      let roleKey: UserRole;
      let category: string;
      let subRole: string;

      if (activeRole === 'user') {
        category = 'user';
        if (selectedPlan === 'User Buyer') {
          roleKey = 'buyer';
          subRole = 'buyer';
        } else {
          roleKey = 'buyer'; // Explorer also maps to buyer role
          subRole = 'buyer';
        }
      } else if (activeRole === 'builder') {
        category = 'builder';
        if (selectedPlan === 'Sales Rep') {
          roleKey = 'sales_rep';
          subRole = 'builder-rep';
        } else {
          roleKey = 'builder';
          subRole = selectedPlan === 'Builder Enterprise' ? 'builder-corp' : 'builder-small';
        }
      } else if (activeRole === 'community') {
        category = 'community';
        if (selectedPlan === 'Community Admin') {
          roleKey = 'community_admin';
          subRole = 'comm-admin';
        } else {
          roleKey = 'community';
          subRole = 'comm-org';
        }
      } else if (activeRole === 'corporate') {
        category = 'corporate';
        roleKey = 'corporate_management';
        subRole = 'corporate-mgmt';
      } else {
        roleKey = 'buyer';
        category = 'user';
        subRole = 'buyer';
      }

      // Map plan to backend format
      const backendPlan = onboardingService.mapPlanName(selectedPlan);
      const backendRole = onboardingService.mapRole(roleKey);

      // Save role selection to backend
      await onboardingService.commitRoleSelection({
        user_public_id: user?.id || '',
        role: backendRole as any,
        selected_plan: backendPlan,
        org_id: orgId || undefined,
      });

      console.log('Role saved successfully:', roleKey, selectedPlan, backendPlan);

      // Navigate to form-selection with role parameters
      const params = new URLSearchParams({
        category,
        subRole,
        plan: selectedPlan,
      });

      router.push(`/onboarding/form-selection?${params.toString()}`);
    } catch (err: any) {
      console.error('Failed to save onboarding:', err);
      setError(err.response?.data?.message || 'Failed to save role selection. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-200 font-sans antialiased">
      {/* Two Column Layout */}
      <div className="flex min-h-screen">

        {/* Left Side - Image/Visual */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-zinc-900 via-zinc-900 to-black relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(245, 196, 48) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-12 w-full">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0 relative">
                <Image
                  src="/artitec_logo.png"
                  alt="Artitec Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">Artitec</span>
            </div>

            {/* Main Visual Content */}
            <div className="flex-1 flex items-center justify-center">
              <div className="max-w-md space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-bold text-white leading-tight">
                    Choose the right plan for your journey
                  </h2>
                  <p className="text-lg text-zinc-400 leading-relaxed">
                    Whether you're exploring dream homes, building communities, or managing properties - we have the perfect plan for you.
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Personalized Experience</h3>
                      <p className="text-sm text-zinc-400">Tailored features based on your role and needs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Flexible Plans</h3>
                      <p className="text-sm text-zinc-400">Start free and upgrade as you grow</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">24/7 Support</h3>
                      <p className="text-sm text-zinc-400">Our team is here to help you succeed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Quote */}
            <div className="border-l-2 border-brand-400 pl-4">
              <p className="text-zinc-400 italic mb-2">
                "Artitec transformed how we manage our community. The platform is intuitive and powerful."
              </p>
              <p className="text-sm text-zinc-500">— Sarah Johnson, HOA President</p>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-black">
          <div className="w-full max-w-xl flex flex-col h-full lg:h-auto lg:max-h-[90vh]">

        {/* Header */}
        <header className="flex-none mb-8">
          <div className="flex items-center justify-between mb-8">
            {/* Logo - Mobile Only */}
            <div className="flex items-center gap-2.5 lg:hidden">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-200 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-400/20">
                <span className="font-serif font-bold text-black text-sm">A</span>
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-white">Artitec</span>
            </div>

            {/* Steps */}
            <div className="flex flex-col items-end lg:items-start lg:w-full">
              <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Step 2 of 4</span>
              <div className="flex gap-2">
                <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                <div className="w-8 h-1 bg-brand-400 rounded-full shadow-[0_0_10px_rgba(245,196,48,0.5)]"></div>
                <div className="w-8 h-1 bg-zinc-800 rounded-full"></div>
                <div className="w-8 h-1 bg-zinc-800 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2">Choose your role</h1>
            <p className="text-sm lg:text-base text-zinc-400">Select how you will interact with the platform.</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">

          {/* Tabs */}
          <div className="mb-6">
            <div className="grid grid-cols-4 gap-2 p-1.5 bg-zinc-900/60 rounded-2xl border border-zinc-800/50">
              <TabButton
                active={activeRole === 'user'}
                onClick={() => switchRole('user')}
                icon={<User size={16} />}
                label="User"
              />
              <TabButton
                active={activeRole === 'builder'}
                onClick={() => switchRole('builder')}
                icon={<Hammer size={16} />}
                label="Builder"
              />
              <TabButton
                active={activeRole === 'community'}
                onClick={() => switchRole('community')}
                icon={<Users size={16} />}
                label="Community"
              />
              <TabButton
                active={activeRole === 'corporate'}
                onClick={() => switchRole('corporate')}
                icon={<Briefcase size={16} />}
                label="Corporate"
              />
            </div>
          </div>

          {/* Views Container */}
          <div className="space-y-6">

            {/* User View */}
            {activeRole === 'user' && (
              <div className="animate-slide-up">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Available Plans</span>
                  <span className="text-[10px] text-zinc-600 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded-md">Personal</span>
                </div>

                <div className="space-y-3">
                  {/* Explorer Card */}
                  <div
                    onClick={() => selectPlan('User Free')}
                    className={`plan-card group relative overflow-hidden bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'User Free' ? 'border-brand-400 bg-zinc-900/80 shadow-[0_0_0_1px_rgb(245,196,48),0_10px_40px_-10px_rgba(245,196,48,0.15)]' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-zinc-800/50 flex items-center justify-center text-zinc-200 ring-1 ring-white/5">
                          <Coffee size={20} />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-lg font-bold text-white tracking-tight">$0</span>
                          <span className="text-xs text-zinc-500 font-medium">/forever</span>
                        </div>
                      </div>

                      <h3 className="text-base font-semibold text-white mb-1">Explorer</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-5">Perfect for browsing designs and saving your favorite inspirations.</p>

                      <ul className="space-y-3 border-t border-dashed border-zinc-800 pt-4">
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Browse infinite catalog
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Create 3 moodboards
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Contact builders directly
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Buyer Card */}
                  <div
                    onClick={() => selectPlan('User Buyer')}
                    className={`plan-card group relative overflow-hidden bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'User Buyer' ? 'border-brand-400 bg-zinc-900/80 shadow-[0_0_0_1px_rgb(245,196,48),0_10px_40px_-10px_rgba(245,196,48,0.15)]' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-4">
                        <div className="w-10 h-10 rounded-xl bg-zinc-800/50 flex items-center justify-center text-zinc-200 ring-1 ring-white/5">
                          <Home size={20} />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-lg font-bold text-white tracking-tight">$0</span>
                          <span className="text-xs text-zinc-500 font-medium">/forever</span>
                        </div>
                      </div>

                      <h3 className="text-base font-semibold text-white mb-1">Buyer</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-5">Actively searching for a new community to make home.</p>

                      <ul className="space-y-3 border-t border-dashed border-zinc-800 pt-4">
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Search available communities
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Save and compare properties
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Direct contact with builders
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Virtual tour scheduling
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Builder View */}
            {activeRole === 'builder' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Professional Access</span>
                </div>

                <div className="space-y-3">
                  {/* Sales Rep */}
                  <div
                    onClick={() => {
                      setSelectedPlan('Sales Rep');
                      setShowSalesInput(!showSalesInput);
                      setShowCommunityInput(false);
                    }}
                    className={`plan-card group bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Sales Rep' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <ShieldCheck size={16} className="text-brand-400" />
                          <h3 className="text-sm font-semibold text-white">Sales Representative</h3>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-brand-400/10 text-brand-400 border border-brand-400/20">VERIFY</span>
                      </div>
                      <p className="text-xs text-zinc-400 mb-0 group-hover:text-zinc-300 transition-colors">Join an existing Builder Organization.</p>

                      {showSalesInput && (
                        <div className="mt-4 pt-4 border-t border-zinc-800/50 animate-fade-in">
                          <label className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2 block">Organization ID</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="ORG-XXXX-XXXX"
                              value={orgId}
                              onChange={(e) => setOrgId(e.target.value.toUpperCase())}
                              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 placeholder-zinc-700 transition-all uppercase font-mono"
                              onClick={(e) => e.stopPropagation()}
                            />
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log('Verifying org:', orgId);
                              }}
                              className="bg-brand-400 hover:bg-brand-500 text-black p-2 rounded-lg transition-colors flex items-center justify-center"
                            >
                              <ArrowRight size={16} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Pro Builder */}
                  <div
                    onClick={() => selectPlan('Builder Pro')}
                    className={`plan-card group relative bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Builder Pro' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    {/* Popular Tag */}
                    <div className="absolute top-4 right-4">
                      <span className="flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
                      </span>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center text-brand-400 ring-1 ring-brand-400/20">
                          <TrendingUp size={16} />
                        </div>
                        <h3 className="text-sm font-semibold text-white">Growing Builders</h3>
                      </div>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-xl font-bold text-white tracking-tight">$49</span>
                        <span className="text-xs text-zinc-500">/mo</span>
                      </div>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-xs text-zinc-400">
                          <Check size={14} className="text-zinc-600" />
                          Up to 5 Listings
                        </li>
                        <li className="flex items-center gap-2 text-xs text-zinc-400">
                          <Check size={14} className="text-zinc-600" />
                          Basic Analytics
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Enterprise Builder */}
                  <div
                    onClick={() => selectPlan('Builder Enterprise')}
                    className={`plan-card group bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Builder Enterprise' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white">
                          <Building2 size={16} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">Enterprise Developer</h3>
                          <p className="text-[10px] text-zinc-500">For large scale developments</p>
                        </div>
                      </div>

                      <ul className="space-y-2 mb-4">
                        <li className="flex items-center gap-2 text-xs text-zinc-400">
                          <Check size={14} className="text-brand-400" />
                          Unlimited Listings & Teams
                        </li>
                        <li className="flex items-center gap-2 text-xs text-zinc-400">
                          <Check size={14} className="text-brand-400" />
                          API Access & Dedicated Support
                        </li>
                      </ul>

                      <div className="flex items-center justify-between pt-3 border-t border-zinc-800/50">
                        <span className="text-xs text-zinc-300 font-medium">Contact Sales</span>
                        <ArrowUpRight size={16} className="text-zinc-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Community View */}
            {activeRole === 'community' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Management & Access</span>
                </div>

                <div className="space-y-3">
                  {/* Community Admin */}
                  <div
                    onClick={() => {
                      setSelectedPlan('Community Admin');
                      setShowCommunityInput(!showCommunityInput);
                      setShowSalesInput(false);
                    }}
                    className={`plan-card group bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Community Admin' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <UserCog size={16} className="text-brand-400" />
                          <h3 className="text-sm font-semibold text-white">Community Administrator</h3>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-brand-400/10 text-brand-400 border border-brand-400/20">JOIN</span>
                      </div>
                      <p className="text-xs text-zinc-400 mb-0 group-hover:text-zinc-300 transition-colors">Manage a community by entering your credentials.</p>

                      {showCommunityInput && (
                        <div className="mt-4 pt-4 border-t border-zinc-800/50 animate-fade-in">
                          <label className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2 block">Community Organization ID</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="COM-XXXX-XXXX"
                              value={orgId}
                              onChange={(e) => setOrgId(e.target.value.toUpperCase())}
                              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 placeholder-zinc-700 transition-all uppercase font-mono"
                              onClick={(e) => e.stopPropagation()}
                            />
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                console.log('Verifying community:', orgId);
                              }}
                              className="bg-brand-400 hover:bg-brand-500 text-black p-2 rounded-lg transition-colors flex items-center justify-center"
                            >
                              <ArrowRight size={16} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* HOA & Managers */}
                  <div
                    onClick={() => selectPlan('Community Enterprise')}
                    className={`plan-card group bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Community Enterprise' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white">
                          <Landmark size={16} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">HOA & Managers</h3>
                          <p className="text-[10px] text-zinc-500">Create new community</p>
                        </div>
                      </div>

                      <div className="bg-zinc-950 border border-zinc-800/50 rounded-lg p-3 mb-4">
                        <p className="text-xs text-zinc-400 italic">"Streamlines our architectural review process significantly."</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-zinc-800/50">
                        <span className="text-xs text-zinc-300 font-medium">Custom Pricing</span>
                        <ChevronRight size={16} className="text-zinc-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Corporate View */}
            {activeRole === 'corporate' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Enterprise Management</span>
                </div>

                <div className="space-y-3">
                  {/* Corporate Management */}
                  <div
                    onClick={() => selectPlan('Corporate Management')}
                    className={`plan-card group bg-zinc-900/40 border rounded-2xl cursor-pointer hover:border-zinc-700 transition-all ${
                      selectedPlan === 'Corporate Management' ? 'border-brand-400 bg-zinc-900/80' : 'border-zinc-800'
                    }`}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center text-brand-400 ring-1 ring-brand-400/20">
                          <Briefcase size={16} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">Corporate Management</h3>
                          <p className="text-[10px] text-zinc-500">Enterprise-wide oversight</p>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed mb-5">Access company-wide data, manage multiple organizations, and oversee enterprise operations.</p>

                      <ul className="space-y-3 border-t border-dashed border-zinc-800 pt-4">
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Full organization access
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Enterprise analytics & reporting
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Multi-site management
                        </li>
                        <li className="flex items-center gap-3 text-xs text-zinc-300">
                          <Check size={14} className="text-brand-400" />
                          Advanced permissions & controls
                        </li>
                      </ul>

                      <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-800/50">
                        <span className="text-xs text-zinc-300 font-medium">Contact for Access</span>
                        <ArrowUpRight size={16} className="text-zinc-500 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>

        {/* Footer */}
        <footer className="flex-none mt-8 pt-6 border-t border-zinc-900">
          <div className="flex flex-col gap-4">
            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-500">Selected plan:</span>
              <span className="font-semibold text-white bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/50">
                {activeRole === 'user' && selectedPlan === 'User Free' && 'User • Explorer'}
                {activeRole === 'user' && selectedPlan === 'User Buyer' && 'User • Buyer'}
                {activeRole === 'builder' && selectedPlan === 'Sales Rep' && 'Builder • Sales Rep'}
                {activeRole === 'builder' && selectedPlan === 'Builder Pro' && 'Builder • Growing'}
                {activeRole === 'builder' && selectedPlan === 'Builder Enterprise' && 'Builder • Enterprise'}
                {activeRole === 'community' && selectedPlan === 'Community Admin' && 'Community • Admin'}
                {activeRole === 'community' && selectedPlan === 'Community Enterprise' && 'Community • HOA'}
                {activeRole === 'corporate' && selectedPlan === 'Corporate Management' && 'Corporate • Management'}
              </span>
            </div>
            <button
              onClick={handleContinue}
              disabled={isLoading}
              className="w-full bg-white hover:bg-zinc-100 text-black font-semibold h-14 rounded-xl text-base transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  Continue to Profile Setup
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>
        </footer>

        </div>
      </div>

    </div>
  </div>
  );
}

// Tab Button Component
function TabButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-300 ${
        active ? 'text-white' : 'text-zinc-500'
      }`}
    >
      <span className="mb-0.5 transition-colors">{icon}</span>
      <span>{label}</span>
      <div
        className={`absolute inset-0 rounded-lg -z-10 transition-all duration-200 ${
          active
            ? 'bg-brand-400 opacity-100 scale-100 shadow-lg shadow-brand-400/20'
            : 'bg-zinc-800 opacity-0 scale-95'
        }`}
      />
    </button>
  );
}
