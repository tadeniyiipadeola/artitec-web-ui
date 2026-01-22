'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Save, Lock, Shield, Smartphone, Monitor, MapPin, Eye, EyeOff, Check, X, User, Bell, CreditCard } from 'lucide-react';
import { useAuth } from '@/contexts/customer/AuthContext';
import ArtitecHeader from '@/components/ArtitecHeader';
import ArtitecSideNav from '@/components/ArtitecSideNav';

export default function SecurityPage() {
  const { user } = useAuth();

  // Password states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // 2FA state
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Active sessions
  const activeSessions = [
    {
      id: '1',
      device: 'MacBook Pro',
      location: 'San Francisco, CA',
      ip: '192.168.1.1',
      lastActive: '2 minutes ago',
      current: true,
    },
    {
      id: '2',
      device: 'iPhone 14 Pro',
      location: 'San Francisco, CA',
      ip: '192.168.1.2',
      lastActive: '1 hour ago',
      current: false,
    },
    {
      id: '3',
      device: 'Chrome on Windows',
      location: 'Oakland, CA',
      ip: '192.168.1.3',
      lastActive: '3 days ago',
      current: false,
    },
  ];

  // Password validation
  const passwordRequirements = [
    { met: newPassword.length >= 8, text: 'At least 8 characters' },
    { met: /[A-Z]/.test(newPassword), text: 'One uppercase letter' },
    { met: /[a-z]/.test(newPassword), text: 'One lowercase letter' },
    { met: /[0-9]/.test(newPassword), text: 'One number' },
    { met: /[^A-Za-z0-9]/.test(newPassword), text: 'One special character' },
  ];

  const passwordsMatch = newPassword === confirmPassword && newPassword !== '';
  const allRequirementsMet = passwordRequirements.every((req) => req.met);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-gray-50 dark:bg-zinc-950 relative antialiased">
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
        .dark .toggle-checkbox:checked + .toggle-label {
          background-color: white;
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
        .dark .toggle-label {
          background-color: #3f3f46;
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
        .dark .toggle-label:after {
          background-color: #18181b;
        }
        .peer:checked + .toggle-label:after {
          transform: translateX(16px);
        }
        .dark .peer:checked + .toggle-label:after {
          background-color: #18181b;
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
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-zinc-400">
                  <span className="hover:text-gray-900 dark:hover:text-white cursor-pointer transition-colors">Settings</span>
                  <span className="text-gray-300 dark:text-zinc-600">/</span>
                  <span className="text-gray-900 dark:text-white">Security & Login</span>
                </div>
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Security & Login</h1>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-xs font-medium text-gray-600 dark:text-zinc-300 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-zinc-700 hover:text-gray-900 dark:hover:text-white transition-all">
                  Cancel
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white dark:text-black bg-gray-900 dark:bg-white rounded-lg shadow-sm hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors">
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Sidebar: Quick Actions Menu */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-2">
                  <nav className="space-y-0.5">
                    <Link href="/settings/account" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                      <User size={16} className="text-gray-400 dark:text-zinc-500" />
                      General Information
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                      <Bell size={16} className="text-gray-400 dark:text-zinc-500" />
                      Notifications
                    </a>
                    <Link href="/settings/security" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-zinc-800 rounded-lg">
                      <Shield size={16} className="text-gray-500 dark:text-zinc-300" />
                      Security & Login
                    </Link>
                    <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                      <CreditCard size={16} className="text-gray-400 dark:text-zinc-500" />
                      Billing
                    </a>
                  </nav>
                </div>
              </div>

              {/* Right Column: Security Content */}
              <div className="lg:col-span-8 space-y-6">
              {/* Change Password Section */}
              <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950 rounded-lg flex items-center justify-center">
                    <Lock size={20} className="text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">Change Password</h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Update your password regularly to keep your account secure</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Current Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 dark:text-zinc-300">Current Password</label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-3 py-2 pr-10 text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-lg focus:outline-none focus:border-gray-400 dark:focus:border-zinc-500 focus:ring-1 focus:ring-gray-200 dark:focus:ring-zinc-600 transition-all placeholder:text-gray-300 dark:placeholder:text-zinc-500"
                        placeholder="Enter current password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300"
                      >
                        {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* New Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 dark:text-zinc-300">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3 py-2 pr-10 text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-lg focus:outline-none focus:border-gray-400 dark:focus:border-zinc-500 focus:ring-1 focus:ring-gray-200 dark:focus:ring-zinc-600 transition-all placeholder:text-gray-300 dark:placeholder:text-zinc-500"
                        placeholder="Enter new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300"
                      >
                        {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>

                    {/* Password Requirements */}
                    {newPassword && (
                      <div className="mt-3 space-y-2">
                        {passwordRequirements.map((req, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs">
                            {req.met ? (
                              <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <X size={14} className="text-gray-300 dark:text-zinc-600" />
                            )}
                            <span className={req.met ? 'text-emerald-700 dark:text-emerald-400' : 'text-gray-500 dark:text-zinc-400'}>
                              {req.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-gray-700 dark:text-zinc-300">Confirm New Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-3 py-2 pr-10 text-sm text-gray-900 dark:text-white border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 rounded-lg focus:outline-none focus:border-gray-400 dark:focus:border-zinc-500 focus:ring-1 focus:ring-gray-200 dark:focus:ring-zinc-600 transition-all placeholder:text-gray-300 dark:placeholder:text-zinc-500"
                        placeholder="Confirm new password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 hover:text-gray-600 dark:hover:text-zinc-300"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                    {confirmPassword && !passwordsMatch && (
                      <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                        <X size={12} /> Passwords do not match
                      </p>
                    )}
                    {passwordsMatch && (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <Check size={12} /> Passwords match
                      </p>
                    )}
                  </div>

                  <button
                    disabled={!allRequirementsMet || !passwordsMatch || !currentPassword}
                    className="px-4 py-2 text-xs font-medium text-white dark:text-black bg-gray-900 dark:bg-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-50 dark:bg-purple-950 rounded-lg flex items-center justify-center">
                      <Shield size={20} className="text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">Two-Factor Authentication</h3>
                      <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={twoFactorEnabled}
                      onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                    />
                    <div className="toggle-label peer-checked:bg-gray-900 dark:peer-checked:bg-white"></div>
                  </label>
                </div>

                {twoFactorEnabled && (
                  <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-100 dark:border-purple-900/50">
                    <p className="text-sm text-purple-900 dark:text-purple-300 font-medium mb-2">Setup Required</p>
                    <p className="text-xs text-purple-700 dark:text-purple-400 mb-3">
                      Download an authenticator app and scan the QR code to complete setup.
                    </p>
                    <button className="px-4 py-2 text-xs font-medium text-purple-700 dark:text-purple-300 bg-white dark:bg-purple-950/50 border border-purple-200 dark:border-purple-900 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/50 transition-colors">
                      Configure 2FA
                    </button>
                  </div>
                )}
              </div>

              {/* Active Sessions */}
              <div className="bg-white dark:bg-zinc-900/50 rounded-xl border border-gray-200/80 dark:border-zinc-800 shadow-sm p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950 rounded-lg flex items-center justify-center">
                    <Monitor size={20} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">Active Sessions</h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">Manage devices where you're currently logged in</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSessions.map((session) => (
                    <div
                      key={session.id}
                      className={`p-4 rounded-lg border transition-all ${
                        session.current
                          ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/50 dark:bg-emerald-950/30'
                          : 'border-gray-200 dark:border-zinc-700 bg-gray-50/50 dark:bg-zinc-800/50'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            session.current ? 'bg-emerald-100 dark:bg-emerald-900' : 'bg-gray-100 dark:bg-zinc-700'
                          }`}>
                            {session.device.includes('Phone') ? (
                              <Smartphone size={18} className={session.current ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-zinc-300'} />
                            ) : (
                              <Monitor size={18} className={session.current ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-zinc-300'} />
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">{session.device}</h4>
                              {session.current && (
                                <span className="px-2 py-0.5 text-[10px] font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 rounded-full border border-emerald-200 dark:border-emerald-900">
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-xs text-gray-600 dark:text-zinc-400">
                              <MapPin size={12} />
                              <span>{session.location}</span>
                              <span className="text-gray-300 dark:text-zinc-600">•</span>
                              <span>{session.ip}</span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-zinc-500 mt-1">Last active: {session.lastActive}</p>
                          </div>
                        </div>
                        {!session.current && (
                          <button className="px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors">
                            Revoke
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800">
                  <button className="text-xs font-medium text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                    Sign out of all other sessions
                  </button>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
