'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import {
  ChevronLeft,
  User,
  Hammer,
  Landmark,
  Mail,
  Briefcase,
  Home,
  Calendar,
  Building2,
  ShieldCheck,
  Key,
  CheckCircle,
  Eye,
  Phone,
  Info,
  Search,
  ArrowRight,
  MapPlus,
  Globe,
  Hourglass,
  BadgeCheck,
  Smartphone,
  Check,
  Users,
} from 'lucide-react';

type MainCategory = 'user' | 'builder' | 'community';
type UserSubRole = 'buyer' | 'resident';
type BuilderSubRole = 'builder-corp' | 'builder-small' | 'builder-rep';
type CommunitySubRole = 'comm-org' | 'comm-admin';

export default function FormSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get initial values from URL parameters
  const categoryParam = searchParams.get('category') as MainCategory | null;
  const subRoleParam = searchParams.get('subRole');

  const [activeCategory, setActiveCategory] = useState<MainCategory>(categoryParam || 'user');
  const [userSubRole, setUserSubRole] = useState<UserSubRole>('buyer');
  const [builderSubRole, setBuilderSubRole] = useState<BuilderSubRole>('builder-corp');
  const [communitySubRole, setCommunitySubRole] = useState<CommunitySubRole>('comm-org');
  const [showCommunityRequest, setShowCommunityRequest] = useState(false);

  // Set initial sub-role based on URL parameters
  useEffect(() => {
    if (subRoleParam) {
      if (categoryParam === 'user' && (subRoleParam === 'buyer' || subRoleParam === 'resident')) {
        setUserSubRole(subRoleParam as UserSubRole);
      } else if (categoryParam === 'builder' && (subRoleParam === 'builder-corp' || subRoleParam === 'builder-small' || subRoleParam === 'builder-rep')) {
        setBuilderSubRole(subRoleParam as BuilderSubRole);
      } else if (categoryParam === 'community' && (subRoleParam === 'comm-org' || subRoleParam === 'comm-admin')) {
        setCommunitySubRole(subRoleParam as CommunitySubRole);
      }
    }
  }, [categoryParam, subRoleParam]);

  const getRoleLabel = () => {
    if (activeCategory === 'user') {
      return userSubRole === 'buyer' ? 'User • Buying' : 'User • Joining';
    }
    if (activeCategory === 'builder') {
      if (builderSubRole === 'builder-corp') return 'Builder • Corporate';
      if (builderSubRole === 'builder-small') return 'Builder • Growing';
      return 'Builder • Sales Representative';
    }
    if (activeCategory === 'community') {
      return communitySubRole === 'comm-org' ? 'Community • Manager' : 'Community • Admin';
    }
    return '';
  };

  const getHeaderSubtitle = () => {
    if (activeCategory === 'user') return 'Provide your information to continue.';
    if (activeCategory === 'builder') return 'Tell us about your business.';
    return 'Complete your community profile.';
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
                    Complete your profile
                  </h2>
                  <p className="text-lg text-zinc-400 leading-relaxed">
                    Tell us more about yourself so we can personalize your experience and connect you with the right opportunities.
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Personalized Matches</h3>
                      <p className="text-sm text-zinc-400">Get connected with builders and communities that match your preferences</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Secure & Private</h3>
                      <p className="text-sm text-zinc-400">Your information is encrypted and protected</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-400/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Check size={16} className="text-brand-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">Quick Setup</h3>
                      <p className="text-sm text-zinc-400">Complete your profile in just a few minutes</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Quote */}
            <div className="border-l-2 border-brand-400 pl-4">
              <p className="text-zinc-400 italic mb-2">
                "The onboarding process was seamless and intuitive. I was matched with perfect builder options right away."
              </p>
              <p className="text-sm text-zinc-500">— Michael Chen, Homebuyer</p>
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
              <span className="text-[10px] font-medium text-zinc-500 uppercase tracking-wider mb-2">Step 3 of 4</span>
              <div className="flex gap-2">
                <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                <div className="w-8 h-1 bg-brand-400 rounded-full"></div>
                <div className="w-8 h-1 bg-brand-400 rounded-full shadow-[0_0_10px_rgba(245,196,48,0.5)]"></div>
                <div className="w-8 h-1 bg-zinc-800 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => router.push('/onboarding')}
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm font-medium">Back to Role Selection</span>
          </button>

          {/* Title */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-2">Complete your profile</h1>
            <p className="text-sm lg:text-base text-zinc-400">{getHeaderSubtitle()}</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">

          {/* Views Container */}
          <div className="space-y-6">

            {/* USER FORM */}
            {activeCategory === 'user' && (
              <div className="space-y-6 animate-fade-in">
                {/* Buying Banner */}
                {userSubRole === 'buyer' && (
                  <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden animate-fade-in">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                        <Home className="text-brand-400 w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">Homebuyer Profile</h3>
                        <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                          For buyers looking to purchase a new home. Connect with builders, explore communities, and find your dream home.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Joining Banner */}
                {userSubRole === 'resident' && (
                  <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden animate-fade-in">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                        <Landmark className="text-brand-400 w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-white">Community Resident Profile</h3>
                        <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                          For residents joining their existing community. Connect with neighbors, access amenities, and stay updated with events.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Personal Info (Shared - Name/Contact) */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                      Contact Information
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                        First Name <span className="text-brand-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ava"
                        className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                        Last Name <span className="text-brand-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Stone"
                        className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                        Email <span className="text-brand-500">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                        <input
                          type="email"
                          placeholder="name@example.com"
                          className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                        Phone <span className="text-brand-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                        <input
                          type="tel"
                          placeholder="(555) 000-0000"
                          className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* BUYER SPECIFIC FIELDS */}
                {userSubRole === 'buyer' && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Demographics & Address */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Demographics & Address
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Date of Birth <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="date"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-400 bg-zinc-900/50 border border-zinc-700/40 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Gender
                          </label>
                          <select className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%2371717a%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3e%3cpolyline%20points=%276%209%2012%2015%2018%209%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[position:right_0.75rem_center] bg-[length:1em]">
                            <option>Prefer not to say</option>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Current Address <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Financials */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Financial & Budget
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Annual Household Income
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-zinc-500 font-sans text-sm">$</span>
                          <input
                            type="text"
                            placeholder="120,000"
                            className="art-input w-full rounded-xl pl-7 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Min Budget
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-zinc-500 font-sans text-sm">$</span>
                            <input
                              type="text"
                              placeholder="250,000"
                              className="art-input w-full rounded-xl pl-7 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Max Budget
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-zinc-500 font-sans text-sm">$</span>
                            <input
                              type="text"
                              placeholder="500,000"
                              className="art-input w-full rounded-xl pl-7 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="text-xs font-medium text-zinc-300">Down Payment %</label>
                          <span className="text-brand-400 font-bold font-mono">20%</span>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" className="flex-1 py-1.5 rounded-lg text-[10px] font-medium border border-zinc-700 hover:bg-zinc-800 transition-colors text-zinc-400">
                            3%
                          </button>
                          <button type="button" className="flex-1 py-1.5 rounded-lg text-[10px] font-medium border border-zinc-700 hover:bg-zinc-800 transition-colors text-zinc-400">
                            5%
                          </button>
                          <button type="button" className="flex-1 py-1.5 rounded-lg text-[10px] font-medium border border-zinc-700 hover:bg-zinc-800 transition-colors text-zinc-400">
                            10%
                          </button>
                          <button type="button" className="flex-1 py-1.5 rounded-lg text-[10px] font-medium bg-brand-500/20 border border-brand-500 text-brand-400 transition-colors">
                            20%
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* RESIDENT SPECIFIC FIELDS (JOINING EXISTING) */}
                {userSubRole === 'resident' && (
                  <div className="space-y-6 animate-fade-in">
                    {/* Extra Resident Personal Details (Address & DOB) */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Demographics & Address
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Date of Birth <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="date"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-400 bg-zinc-900/50 border border-zinc-700/40 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Gender
                          </label>
                          <select className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%2371717a%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3e%3cpolyline%20points=%276%209%2012%2015%2018%209%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[position:right_0.75rem_center] bg-[length:1em]">
                            <option>Prefer not to say</option>
                            <option>Male</option>
                            <option>Female</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Current Address <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Default Search View */}
                    {!showCommunityRequest && (
                      <div className="space-y-6 pt-4 border-t border-zinc-800/50">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                            <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                              Find Community
                            </span>
                          </div>

                          <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex gap-3 items-start">
                            <Info className="text-zinc-400 w-5 h-5 mt-0.5 shrink-0" />
                            <p className="text-xs text-zinc-400 leading-relaxed">
                              <span className="text-white font-medium">Not all communities are active.</span>
                              {' '}Search for yours below. If it's not listed, you can request to add it.
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                              Community Name / Code <span className="text-brand-500">*</span>
                            </label>
                            <div className="relative">
                              <Search className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                              <input
                                type="text"
                                placeholder="Search community..."
                                className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => setShowCommunityRequest(true)}
                              className="text-xs text-brand-400 hover:text-brand-300 font-medium flex items-center gap-1 mt-1 transition-colors"
                            >
                              Don't see your community? Request to add it
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Request Missing Community View */}
                    {showCommunityRequest && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="flex items-center justify-between pb-2 border-b border-zinc-800/50">
                          <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
                            Request New Community
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowCommunityRequest(false)}
                            className="text-[10px] font-medium text-zinc-500 hover:text-white transition-colors"
                          >
                            Cancel
                          </button>
                        </div>

                        <div className="p-3 rounded-xl bg-brand-400/10 border border-brand-400/20 flex gap-3 items-start">
                          <MapPlus className="text-brand-400 w-5 h-5 mt-0.5 shrink-0" />
                          <p className="text-xs text-brand-100 leading-relaxed">
                            Help us grow. Provide the details below and we will verify and add this community.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                              Community Name <span className="text-brand-500">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Pine Valley Estates"
                              className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                              City <span className="text-brand-500">*</span>
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Austin"
                              className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                                State <span className="text-brand-500">*</span>
                              </label>
                              <input
                                type="text"
                                placeholder="e.g. TX"
                                className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                                Zip Code <span className="text-brand-500">*</span>
                              </label>
                              <input
                                type="text"
                                placeholder="e.g. 78701"
                                className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* BUILDER FORM */}
            {activeCategory === 'builder' && (
              <div className="space-y-6 animate-fade-in">
                {/* CORPORATE BUILDER */}
                {builderSubRole === 'builder-corp' && (
                  <div className="space-y-6 animate-fade-in">

                    {/* Header Banner */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                          <Briefcase className="text-brand-400 w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">Corporate Builder Profile</h3>
                          <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                            For established building corporations and large-scale homebuilders with 200+ employees and multiple active communities.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Company Information */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Company Information
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Legal Company Name <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. ABC Home Builders Inc."
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            DBA (If Different)
                          </label>
                          <input
                            type="text"
                            placeholder="Doing Business As"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Years in Business <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="number"
                            placeholder="e.g. 25"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Builder License # <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <BadgeCheck className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="text"
                              placeholder="License Number"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            License State <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. TX"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Primary Contact Person */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Primary Contact Person
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            First Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Michael"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Last Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Johnson"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Job Title <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. VP of Sales"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Email <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="email"
                              placeholder="contact@company.com"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Phone <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="tel"
                              placeholder="(555) 123-4567"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Business Details */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Business Details
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Headquarters Address <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Company Website
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                          <input
                            type="url"
                            placeholder="https://www.example.com"
                            className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Primary Service Areas (Cities/Regions)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Dallas, Austin, Houston"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* GROWING BUILDER */}
                {builderSubRole === 'builder-small' && (
                  <div className="space-y-6 animate-fade-in">

                    {/* Header Banner */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                          <Building2 className="text-brand-400 w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">Growing Builder Profile</h3>
                          <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                            For custom home builders and small to mid-sized building companies with teams of less than 200 employees.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Business Information */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Business Information
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            First Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. John"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Last Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Smith"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Business Name <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Smith Custom Homes"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Builder License # <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <BadgeCheck className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="text"
                              placeholder="License Number"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Years in Business <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="number"
                            placeholder="e.g. 10"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Contact Information
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Email <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="email"
                              placeholder="john@example.com"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Phone <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="tel"
                              placeholder="(555) 123-4567"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Business Address <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Website (Optional)
                        </label>
                        <div className="relative">
                          <Globe className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                          <input
                            type="url"
                            placeholder="https://www.example.com"
                            className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Professional Details */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Professional Details
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Service Areas (Cities/Regions)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Austin, Round Rock, Georgetown"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Specialties / Home Types
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Custom homes, Luxury builds, Modern"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* SALES REPRESENTATIVE */}
                {builderSubRole === 'builder-rep' && (
                  <div className="space-y-6 animate-fade-in">

                    {/* Header Banner */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                          <Briefcase className="text-brand-400 w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">Sales Representative Profile</h3>
                          <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                            For sales representatives and agents working for an existing builder company. Your company must be registered first.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Personal Information */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Personal Information
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            First Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Sarah"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Last Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Williams"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Email <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="email"
                              placeholder="sarah@company.com"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Phone <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="tel"
                              placeholder="(555) 123-4567"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Builder Company Search */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Builder Company
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex gap-3 items-start">
                        <Info className="text-zinc-400 w-5 h-5 mt-0.5 shrink-0" />
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          <span className="text-white font-medium">Search for your builder company.</span>
                          {' '}If not found, contact your manager to register the company first.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Builder Company Name <span className="text-brand-500">*</span>
                        </label>
                        <div className="relative">
                          <Search className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                          <input
                            type="text"
                            placeholder="Search for builder company..."
                            className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Employee ID (If Applicable)
                        </label>
                        <input
                          type="text"
                          placeholder="Your employee ID"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>

                    {/* Professional Details */}
                    <div className="space-y-4 pt-4 border-t border-zinc-800/50">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Professional Details
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Job Title <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Sales Representative"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Start Year
                          </label>
                          <input
                            type="number"
                            placeholder="2024"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Office/Branch Location
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Austin Office"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* COMMUNITY FORM */}
            {activeCategory === 'community' && (
              <div className="space-y-6 animate-fade-in">
                {/* New Community Creation Form */}
                {communitySubRole === 'comm-org' && (
                  <div className="space-y-8 animate-fade-in">

                    {/* Header Banner */}
                    <div className="p-4 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 blur-[50px] rounded-full pointer-events-none" />
                      <div className="flex gap-3">
                        <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
                          <ShieldCheck className="text-brand-400 w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white">First Admin Profile</h3>
                          <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">
                            As the community creator, we need to verify your full identity. You will be the root administrator.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* 1. PERSONAL IDENTITY */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          1. Personal Identity
                        </span>
                        <span className="text-[10px] text-zinc-600 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                          Confidential
                        </span>
                      </div>

                      {/* Names */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            First Name <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Jonathan"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Middle
                          </label>
                          <input
                            type="text"
                            placeholder="Optional"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Last Name <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Reynolds"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      {/* DOB & Gender */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Date of Birth <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="date"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-400 bg-zinc-900/50 border border-zinc-700/40 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Gender
                          </label>
                          <select className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%2371717a%27%20stroke-width=%272%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3e%3cpolyline%20points=%276%209%2012%2015%2018%209%27%3e%3c/polyline%3e%3c/svg%3e')] bg-no-repeat bg-[position:right_0.75rem_center] bg-[length:1em]">
                            <option>Select...</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Non-binary</option>
                            <option>Prefer not to say</option>
                          </select>
                        </div>
                      </div>

                      {/* Home Address */}
                      <div className="space-y-2 pt-2">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider flex items-center gap-1.5">
                          <Home className="w-3 h-3" /> Home Address <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. CONTACT & PROFESSIONAL */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 pb-2 border-b border-zinc-800/50">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          2. Contact & Professional
                        </span>
                      </div>

                      {/* Emails */}
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Personal Email <span className="text-brand-500">*</span>
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="email"
                              placeholder="john.doe@gmail.com"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Work Email
                          </label>
                          <div className="relative">
                            <Briefcase className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                            <input
                              type="email"
                              placeholder="admin@community.com"
                              className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Phones */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Mobile Phone <span className="text-brand-500">*</span>
                          </label>
                          <input
                            type="tel"
                            placeholder="(555) 123-4567"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Work Phone
                          </label>
                          <input
                            type="tel"
                            placeholder="Ext."
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      {/* Job Info */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Job Title
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. HOA Director"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            LinkedIn URL
                          </label>
                          <input
                            type="url"
                            placeholder="linkedin.com/in/..."
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 3. COMMUNITY ENTITY DETAILS */}
                    <div className="space-y-4 pt-4 border-t-2 border-dashed border-zinc-800">
                      <div className="flex items-center gap-2 pb-2">
                        <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
                          3. Community Entity Details
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Community Name <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Oak Meadows"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Developer Name <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Grand Homes LLC"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Location <span className="text-brand-500">*</span>
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            School District
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. ISD 4"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Year Founded
                          </label>
                          <input
                            type="text"
                            placeholder="2024"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Join Community Admin */}
                {communitySubRole === 'comm-admin' && (
                  <div className="space-y-6 animate-fade-in">

                    {/* Header */}
                    <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex gap-3 items-center">
                      <Key className="text-brand-400 w-5 h-5" />
                      <div className="flex-1">
                        <h4 className="text-xs font-semibold text-white">Join Existing Team</h4>
                        <p className="text-[10px] text-zinc-500">Requires Community ID validation</p>
                      </div>
                    </div>

                    {/* 1. IDENTIFICATION */}
                    <div className="space-y-4">
                      {/* Community ID - Top Priority */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-brand-400 tracking-wider">
                          Community ID <span className="text-brand-500">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="Enter ID provided by team"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm font-mono bg-zinc-900/50 border border-brand-500/30 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                      </div>

                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/50 mt-6">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Personal Information
                        </span>
                      </div>

                      {/* Names */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            First Name
                          </label>
                          <input
                            type="text"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Last Name
                          </label>
                          <input
                            type="text"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      {/* DOB */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                          Date of Birth
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-3 text-zinc-500 w-4 h-4" />
                          <input
                            type="date"
                            className="art-input w-full rounded-xl pl-9 pr-3 py-2.5 text-sm text-zinc-400 bg-zinc-900/50 border border-zinc-700/40 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>

                      {/* Home Address */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider flex items-center gap-1.5">
                          <Home className="w-3 h-3" /> Home Address
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. PROFESSIONAL */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-zinc-800/50 mt-2">
                        <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                          Professional Details
                        </span>
                      </div>

                      {/* Emails & Title */}
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Personal Email
                          </label>
                          <input
                            type="email"
                            placeholder="john@email.com"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                            Office Email
                          </label>
                          <input
                            type="email"
                            placeholder="work@community.com"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                              Job Title
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. Manager"
                              className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider">
                              Start Year
                            </label>
                            <input
                              type="number"
                              placeholder="2024"
                              className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Office Address */}
                      <div className="space-y-1.5 pt-2">
                        <label className="text-[10px] uppercase font-semibold text-zinc-500 tracking-wider flex items-center gap-1.5">
                          <Building2 className="w-3 h-3" /> Office Address
                        </label>
                        <input
                          type="text"
                          placeholder="Street Address"
                          className="art-input w-full rounded-xl px-3 py-2.5 text-sm mb-2 bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                        />
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="City"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="State"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                          <input
                            type="text"
                            placeholder="Zip"
                            className="art-input w-full rounded-xl px-3 py-2.5 text-sm bg-zinc-900/50 border border-zinc-700/40 text-white placeholder-zinc-600 focus:outline-none focus:border-brand-400 focus:ring-1 focus:ring-brand-400 transition-all"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </main>

        {/* Footer */}
        <footer className="flex-none mt-8 pt-6 border-t border-zinc-900">
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-500">Selected profile:</span>
              <span className="font-semibold text-white bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/50">
                {getRoleLabel()}
              </span>
            </div>
            <button
              onClick={() => {
                const params = new URLSearchParams({
                  category: activeCategory,
                  subRole: activeCategory === 'user' ? userSubRole : activeCategory === 'builder' ? builderSubRole : communitySubRole,
                  plan: getRoleLabel(),
                });
                router.push(`/onboarding/tier-selection?${params.toString()}`);
              }}
              className="w-full bg-white hover:bg-zinc-100 text-black font-semibold h-14 rounded-xl text-base transition-all flex items-center justify-center gap-3 shadow-lg active:scale-[0.98]"
            >
              Continue to Review
              <ArrowRight size={20} />
            </button>
          </div>
        </footer>

        </div>
      </div>

    </div>
  </div>
  );
}
