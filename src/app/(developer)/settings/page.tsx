'use client';

import { useState } from 'react';
import {
  Settings2,
  Bell,
  Database,
  Shield,
  Zap,
  Save,
  RefreshCw,
} from 'lucide-react';

export default function SettingsPage() {
  const [autoApprove, setAutoApprove] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [slackNotifications, setSlackNotifications] = useState(false);
  const [autoRetry, setAutoRetry] = useState(true);
  const [maxRetries, setMaxRetries] = useState(3);
  const [confidenceThreshold, setConfidenceThreshold] = useState(95);
  const [syncInterval, setSyncInterval] = useState(24);

  const handleSave = () => {
    // Save settings logic here
    console.log('Settings saved');
  };

  const handleReset = () => {
    // Reset to defaults
    setAutoApprove(false);
    setEmailNotifications(true);
    setSlackNotifications(false);
    setAutoRetry(true);
    setMaxRetries(3);
    setConfidenceThreshold(95);
    setSyncInterval(24);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-14 flex items-center justify-between px-5 border-b border-zinc-800/60 bg-zinc-925/50 flex-shrink-0">
        <div>
          <h1 className="text-sm font-semibold text-zinc-100">Settings</h1>
          <p className="text-xs text-zinc-500">Configure developer tools and preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 rounded-md hover:bg-zinc-800 transition-colors text-sm font-medium"
          >
            <RefreshCw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-400 text-black rounded-md hover:bg-brand-500 transition-colors text-sm font-medium shadow-[0_0_15px_rgba(245,196,48,0.2)] hover:shadow-[0_0_20px_rgba(245,196,48,0.3)]"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Automation Settings */}
        <div className="linear-panel rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-brand-400" />
            <h2 className="text-sm font-semibold text-zinc-100">Automation</h2>
          </div>

          <div className="space-y-4">
            {/* Auto-approve */}
            <div className="flex items-center justify-between py-3 border-b border-zinc-800/40">
              <div>
                <div className="text-sm font-medium text-zinc-100 mb-1">Auto-approve changes</div>
                <div className="text-xs text-zinc-500">
                  Automatically approve changes above confidence threshold
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoApprove}
                  onChange={(e) => setAutoApprove(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-400"></div>
              </label>
            </div>

            {/* Confidence Threshold */}
            <div className="py-3 border-b border-zinc-800/40">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-zinc-100 mb-1">
                    Confidence threshold
                  </div>
                  <div className="text-xs text-zinc-500">
                    Minimum confidence score for auto-approval
                  </div>
                </div>
                <span className="text-sm font-bold text-brand-400">{confidenceThreshold}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-400"
              />
            </div>

            {/* Auto-retry */}
            <div className="flex items-center justify-between py-3 border-b border-zinc-800/40">
              <div>
                <div className="text-sm font-medium text-zinc-100 mb-1">Auto-retry failed jobs</div>
                <div className="text-xs text-zinc-500">Automatically retry failed collection jobs</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRetry}
                  onChange={(e) => setAutoRetry(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-400"></div>
              </label>
            </div>

            {/* Max retries */}
            <div className="py-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-zinc-100 mb-1">Maximum retries</div>
                  <div className="text-xs text-zinc-500">Number of retry attempts for failed jobs</div>
                </div>
                <span className="text-sm font-bold text-brand-400">{maxRetries}</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={maxRetries}
                onChange={(e) => setMaxRetries(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-400"
              />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="linear-panel rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-brand-400" />
            <h2 className="text-sm font-semibold text-zinc-100">Notifications</h2>
          </div>

          <div className="space-y-4">
            {/* Email notifications */}
            <div className="flex items-center justify-between py-3 border-b border-zinc-800/40">
              <div>
                <div className="text-sm font-medium text-zinc-100 mb-1">Email notifications</div>
                <div className="text-xs text-zinc-500">Receive email alerts for important events</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-400"></div>
              </label>
            </div>

            {/* Slack notifications */}
            <div className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-medium text-zinc-100 mb-1">Slack notifications</div>
                <div className="text-xs text-zinc-500">Send alerts to Slack workspace</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={slackNotifications}
                  onChange={(e) => setSlackNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-zinc-800 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:start-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-400"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Data Sync */}
        <div className="linear-panel rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-brand-400" />
            <h2 className="text-sm font-semibold text-zinc-100">Data Synchronization</h2>
          </div>

          <div className="space-y-4">
            {/* Sync interval */}
            <div className="py-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <div className="text-sm font-medium text-zinc-100 mb-1">Sync interval</div>
                  <div className="text-xs text-zinc-500">
                    How often to check for new data (hours)
                  </div>
                </div>
                <span className="text-sm font-bold text-brand-400">{syncInterval}h</span>
              </div>
              <input
                type="range"
                min="1"
                max="72"
                value={syncInterval}
                onChange={(e) => setSyncInterval(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-brand-400"
              />
            </div>
          </div>
        </div>

        {/* API Configuration */}
        <div className="linear-panel rounded-lg p-5">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-brand-400" />
            <h2 className="text-sm font-semibold text-zinc-100">API Configuration</h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs text-zinc-500 mb-2">API Base URL</label>
              <input
                type="text"
                defaultValue="http://localhost:8001/v1"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-brand-400/50"
              />
            </div>
            <div>
              <label className="block text-xs text-zinc-500 mb-2">API Timeout (ms)</label>
              <input
                type="number"
                defaultValue="30000"
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-100 focus:outline-none focus:ring-1 focus:ring-brand-400/50"
              />
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="linear-panel rounded-lg p-5 border-red-500/20">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-red-400" />
            <h2 className="text-sm font-semibold text-red-400">Danger Zone</h2>
          </div>

          <div className="space-y-3">
            <button className="w-full px-4 py-2 bg-red-600/10 text-red-400 border border-red-500/20 rounded-md hover:bg-red-600/20 transition-colors text-sm font-medium">
              Clear All Job History
            </button>
            <button className="w-full px-4 py-2 bg-red-600/10 text-red-400 border border-red-500/20 rounded-md hover:bg-red-600/20 transition-colors text-sm font-medium">
              Reset All Settings to Default
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
