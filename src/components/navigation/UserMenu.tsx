'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown, User, Settings, LogOut, Shield } from 'lucide-react';
import Image from 'next/image';

interface UserMenuProps {
  user: {
    id?: string;
    public_id?: string;
    name?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    avatar?: string;
    role?: string;
  };
  collapsed?: boolean;
  onLogout?: () => void;
  showAdminDashboard?: boolean;
}

export function UserMenu({
  user,
  collapsed = false,
  onLogout,
  showAdminDashboard = false,
}: UserMenuProps) {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const displayName = user.name || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || 'User';

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    if (showMenu) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showMenu]);

  // Close menu when sidebar collapses
  useEffect(() => {
    if (collapsed) {
      setShowMenu(false);
    }
  }, [collapsed]);

  if (collapsed) {
    return (
      <div className="group relative border-t border-gray-800/50 pt-4">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex w-full items-center justify-center rounded-lg p-2 text-gray-300 transition-colors hover:bg-white/5"
        >
          {user.avatar ? (
            <Image
              src={user.avatar}
              alt={displayName}
              width={24}
              height={24}
              className="rounded-full"
            />
          ) : (
            <User className="h-5 w-5" />
          )}
        </button>
        <div className="absolute left-full ml-2 hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg group-hover:block whitespace-nowrap z-50 bottom-0">
          {displayName}
        </div>
      </div>
    );
  }

  return (
    <div className="relative border-t border-gray-800/50 pt-4" ref={menuRef}>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-gray-300 transition-colors hover:bg-white/5"
      >
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={displayName}
            width={32}
            height={32}
            className="rounded-full"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600">
            <User className="h-4 w-4 text-white" />
          </div>
        )}
        <div className="flex-1 overflow-hidden text-left">
          <p className="truncate text-sm font-medium text-white">{displayName}</p>
          {user.email && (
            <p className="truncate text-xs text-gray-500">{user.email}</p>
          )}
        </div>
        <ChevronDown className="h-4 w-4 flex-shrink-0" />
      </button>

      {showMenu && (
        <div className="absolute bottom-full left-0 right-0 mb-2 rounded-lg border border-gray-800 bg-[#0F1117] shadow-xl">
          <div className="p-1">
            <Link
              href={`/profile/${user.public_id || user.id}`}
              onClick={() => setShowMenu(false)}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <User className="h-4 w-4" />
              <span>Your Profile</span>
            </Link>
            {showAdminDashboard && (
              <Link
                href="/admin/dashboard"
                onClick={() => setShowMenu(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                <Shield className="h-4 w-4" />
                <span>Admin Dashboard</span>
              </Link>
            )}
            <Link
              href="/settings"
              onClick={() => setShowMenu(false)}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </Link>
            <div className="my-1 border-t border-gray-800/50" />
            <button
              onClick={() => {
                setShowMenu(false);
                onLogout?.();
              }}
              className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-300 transition-colors hover:bg-white/5 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
