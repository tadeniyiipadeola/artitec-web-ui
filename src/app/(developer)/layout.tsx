'use client';

import { useState, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  LayoutGrid,
  Server,
  GitPullRequest,
  Map,
  ScrollText,
  Settings2,
  Sparkles,
  RefreshCw,
  Plus,
  ChevronDown,
  LogOut,
  Globe,
} from 'lucide-react';
import { useDeveloperAuth } from '@/contexts/developer/DeveloperAuthContext';
import { DeveloperRouteGuard } from '@/components/developer/DeveloperRouteGuard';

// Platform navigation
const platformNav = [
  { name: 'Dashboard', href: '/developer/dashboard', icon: LayoutGrid },
  { name: 'Jobs & Queue', href: '/developer/jobs', icon: Server, badge: '4' },
  { name: 'Changes Review', href: '/developer/changes', icon: GitPullRequest, dot: true },
  { name: 'Coverage & Maps', href: '/developer/coverage', icon: Map },
];

// Data Collection navigation
const dataCollectionNav = [
  { name: 'Web Scrapers', href: '/developer/scrapers', icon: Globe },
  { name: 'AI Collectors', href: '/developer/ai-collectors', icon: Sparkles, badge: 'NEW' },
];

// System navigation
const systemNav = [
  { name: 'Audit Logs', href: '/developer/audit', icon: ScrollText },
  { name: 'Settings', href: '/developer/settings', icon: Settings2 },
];

export default function DeveloperLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useDeveloperAuth();

  return (
    <DeveloperRouteGuard>
      <div className="h-screen flex overflow-hidden bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-zinc-800/60 bg-zinc-925/50 flex flex-col justify-between">
        <div>
          {/* Header */}
          <div className="h-14 flex items-center px-5 border-b border-zinc-800/40">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 flex-shrink-0 relative">
                <Image
                  src="/artitec_logo.png"
                  alt="Artitec Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>
              <span className="font-serif text-base font-bold tracking-tight text-white">
                Artitec <span className="text-zinc-500 font-normal">Dev</span>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-0.5">
            {/* Platform Section */}
            <div className="px-2 py-2 text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
              Platform
            </div>

            {platformNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors group ${
                    isActive
                      ? 'bg-white/6 text-white border border-white/5'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                  {item.badge && (
                    <span className="ml-auto text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700/50">
                      {item.badge}
                    </span>
                  )}
                  {item.dot && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400 shadow-brand-glow" />
                  )}
                </Link>
              );
            })}

            {/* Data Collection Section */}
            <div className="px-2 py-2 mt-4 text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
              Data Collection
            </div>

            {dataCollectionNav.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors group ${
                    isActive
                      ? 'bg-white/6 text-white border border-white/5'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                  {item.badge && (
                    <span className="ml-auto text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700/50">
                      {item.badge}
                    </span>
                  )}
                  {item.dot && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400 shadow-brand-glow" />
                  )}
                </Link>
              );
            })}

            {/* System Section */}
            <div className="px-2 py-2 mt-4 text-[10px] font-medium text-zinc-500 uppercase tracking-wider">
              System
            </div>

            {systemNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm transition-colors group ${
                    isActive
                      ? 'bg-white/6 text-white border border-white/5'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-zinc-800/40 space-y-2">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 border border-zinc-700">
              <span className="font-medium text-xs">
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-200 truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-zinc-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-2 py-2 rounded-md hover:bg-red-500/10 text-zinc-400 hover:text-red-400 transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto relative bg-zinc-950">
        {children}
      </main>

      <style jsx global>{`
        .shadow-glow {
          box-shadow: 0 0 20px -5px rgba(99, 102, 241, 0.15);
        }

        .shadow-brand-glow {
          box-shadow: 0 0 20px -5px rgba(245, 196, 48, 0.3);
        }

        .linear-panel {
          background: linear-gradient(
            180deg,
            rgba(39, 39, 42, 0.4) 0%,
            rgba(24, 24, 27, 0.4) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2),
            inset 0 1px 0 rgba(255, 255, 255, 0.03);
        }

        .linear-button {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.05) 0%,
            rgba(255, 255, 255, 0.02) 100%
          );
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
          transition: all 0.2s;
        }

        .linear-button:hover {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.08) 0%,
            rgba(255, 255, 255, 0.04) 100%
          );
          border-color: rgba(255, 255, 255, 0.15);
        }

        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #52525b;
        }
      `}</style>
      </div>
    </DeveloperRouteGuard>
  );
}
