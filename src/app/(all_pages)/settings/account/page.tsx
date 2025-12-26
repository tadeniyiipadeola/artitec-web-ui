'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Save, Camera, User, Bell, Shield, CreditCard, Mail } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import ArtitecHeader from '@/components/ArtitecHeader';
import ArtitecSideNav from '@/components/ArtitecSideNav';

export default function AccountSettingsPage() {
  const { user } = useAuth();

  // Form states
  const [firstName, setFirstName] = useState('Alex');
  const [lastName, setLastName] = useState('Sterling');
  const [email, setEmail] = useState('alex.sterling@community.dev');
  const [bio, setBio] = useState('Managing development phases and community outreach for the Northwest district.');

  // Notification states
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [lotReservations, setLotReservations] = useState(true);
  const [marketingUpdates, setMarketingUpdates] = useState(false);

  const bioCharLimit = 500;
  const bioCharsLeft = bioCharLimit - bio.length;

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-[#F8FAFC] relative antialiased">
      <style jsx global>{`
        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        /* Custom Toggle Switch */
        .toggle-checkbox:checked {
          right: 0;
          border-color: #0f172a;
        }
        .toggle-checkbox:checked + .toggle-label {
          background-color: #0f172a;
        }
        .toggle-checkbox {
          right: 0;
          z-index: 1;
          border-color: transparent;
        }
        .toggle-label {
          width: 36px;
          height: 20px;
          background-color: #e2e8f0;
          border-radius: 9999px;
          position: relative;
          cursor: pointer;
          transition: background-color 0.2s ease-in-out;
        }
        .toggle-label:after {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          width: 16px;
          height: 16px;
          background-color: white;
          border-radius: 50%;
          transition: transform 0.2s ease-in-out;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }
        .peer:checked + .toggle-label:after {
          transform: translateX(16px);
        }
      `}</style>

      {/* Top Navigation */}
      <ArtitecHeader settingsHref="/settings/account" />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar Navigation */}
        <ArtitecSideNav activeTab="profile" user={user} />

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto space-y-8 p-4 md:p-8">
            {/* Breadcrumb & Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="hover:text-slate-900 cursor-pointer transition-colors">Settings</span>
                  <span className="text-slate-300">/</span>
                  <span className="text-slate-900">My Profile</span>
                </div>
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Account Settings</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-xs font-medium text-slate-600 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:text-slate-900 transition-all">
                  Cancel
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg shadow-sm hover:bg-slate-800 transition-colors">
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Sidebar: Identity Card */}
              <div className="lg:col-span-4 space-y-6">
                {/* User Card */}
                <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm overflow-hidden p-6 text-center relative group">
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                      Active
                    </span>
                  </div>

                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <Image
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
                      alt="Profile"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover rounded-full border-4 border-gray-50 shadow-inner"
                    />
                    <button className="absolute bottom-0 right-0 p-1.5 bg-white border border-gray-200 rounded-full shadow-sm text-slate-500 hover:text-blue-600 transition-colors">
                      <Camera size={14} />
                    </button>
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Alex Sterling</h2>
                  <p className="text-xs text-slate-500 font-medium mb-6">Senior Community Administrator</p>

                  <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-6">
                    <div className="text-center">
                      <div className="text-xl font-semibold text-slate-900 tracking-tight">3</div>
                      <div className="text-[11px] uppercase tracking-wide text-slate-400 font-medium mt-1">Communities</div>
                    </div>
                    <div className="text-center border-l border-gray-100">
                      <div className="text-xl font-semibold text-slate-900 tracking-tight">24</div>
                      <div className="text-[11px] uppercase tracking-wide text-slate-400 font-medium mt-1">Team Members</div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions / Menu */}
                <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-2">
                  <nav className="space-y-0.5">
                    <Link href="/settings/account" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-900 bg-slate-50 rounded-lg">
                      <User size={16} className="text-slate-500" />
                      General Information
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50 rounded-lg transition-colors">
                      <Bell size={16} className="text-slate-400" />
                      Notifications
                    </a>
                    <Link href="/settings/security" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50 rounded-lg transition-colors">
                      <Shield size={16} className="text-slate-400" />
                      Security & Login
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-gray-50 rounded-lg transition-colors">
                      <CreditCard size={16} className="text-slate-400" />
                      Billing
                    </a>
                  </nav>
                </div>
              </div>

              {/* Right Column: Forms */}
              <div className="lg:col-span-8 space-y-6">
                {/* Personal Info Section */}
                <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">Personal Information</h3>
                      <p className="text-xs text-slate-500 mt-1">Update your photo and personal details here.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">First Name</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full px-3 py-2 text-sm text-slate-900 border border-gray-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Last Name</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full px-3 py-2 text-sm text-slate-900 border border-gray-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all placeholder:text-slate-300"
                      />
                    </div>
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Email Address</label>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400">
                          <Mail size={14} />
                        </span>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 border border-gray-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all placeholder:text-slate-300"
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">Bio</label>
                      <textarea
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        maxLength={bioCharLimit}
                        className="w-full px-3 py-2 text-sm text-slate-900 border border-gray-200 rounded-lg focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-200 transition-all placeholder:text-slate-300 resize-none"
                      />
                      <div className="text-[10px] text-slate-400 text-right">{bioCharsLeft} characters left</div>
                    </div>
                  </div>
                </div>

                {/* Notification Preferences */}
                <div className="bg-white rounded-xl border border-gray-200/80 shadow-sm p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-base font-semibold text-slate-900">Notifications</h3>
                      <p className="text-xs text-slate-500 mt-1">Manage how you receive updates.</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-slate-900">Weekly Development Digest</div>
                        <div className="text-xs text-slate-500">Summary of lot sales and construction progress.</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={weeklyDigest}
                          onChange={(e) => setWeeklyDigest(e.target.checked)}
                        />
                        <div className="toggle-label peer-checked:bg-slate-900"></div>
                      </label>
                    </div>
                    <div className="w-full h-px bg-gray-50"></div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-slate-900">New Lot Reservations</div>
                        <div className="text-xs text-slate-500">Instant notification when a lot is reserved.</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={lotReservations}
                          onChange={(e) => setLotReservations(e.target.checked)}
                        />
                        <div className="toggle-label peer-checked:bg-slate-900"></div>
                      </label>
                    </div>
                    <div className="w-full h-px bg-gray-50"></div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-slate-900">Marketing Updates</div>
                        <div className="text-xs text-slate-500">News about builder promotions and events.</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={marketingUpdates}
                          onChange={(e) => setMarketingUpdates(e.target.checked)}
                        />
                        <div className="toggle-label peer-checked:bg-slate-900"></div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Delete Account Zone */}
                <div className="p-6 rounded-xl border border-red-100 bg-red-50/30 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-red-900">Deactivate Account</h3>
                    <p className="text-xs text-red-600/80 mt-1">This will revoke your admin access immediately.</p>
                  </div>
                  <button className="px-4 py-2 text-xs font-medium text-red-700 bg-white border border-red-200 hover:bg-red-50 rounded-lg shadow-sm transition-colors">
                    Deactivate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
