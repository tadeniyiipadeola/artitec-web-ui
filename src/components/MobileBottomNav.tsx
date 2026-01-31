'use client';

/**
 * MOBILE BOTTOM NAVIGATION
 *
 * Glass-effect bottom navigation bar
 * - Shows on all screen sizes in mobile container
 * - Brand accent for active states with glow
 * - Modern dark design with backdrop blur
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Plus,
  MessageSquare,
  User,
} from 'lucide-react';

interface MobileBottomNavProps {
  user: any;
}

export default function MobileBottomNav({ user }: MobileBottomNavProps) {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden absolute bottom-0 w-full glass-nav z-40 pb-safe">
      <div className="flex items-center justify-around px-2 pt-3 pb-4">

        {/* Home (Active) */}
        <Link href="/feed" className="flex flex-col items-center gap-1 w-14 group">
          <div className={`relative p-1.5 rounded-xl transition-all duration-300 group-hover:scale-105 ${
            pathname === '/feed' || pathname?.startsWith('/feed')
              ? 'bg-zinc-800/50 text-brand-400 shadow-[0_0_15px_-3px_rgba(245,196,48,0.3)] border border-brand-500/20'
              : 'text-zinc-500 group-hover:text-white group-hover:bg-white/5'
          }`}>
            <Home size={20} strokeWidth={pathname === '/feed' ? 2.5 : 1.5} />
          </div>
        </Link>

        {/* Search/Explore */}
        <Link href="/explore" className="flex flex-col items-center gap-1 w-14 group">
          <div className={`relative p-1.5 rounded-xl transition-all duration-300 group-hover:scale-105 ${
            pathname === '/explore'
              ? 'bg-zinc-800/50 text-brand-400 shadow-[0_0_15px_-3px_rgba(245,196,48,0.3)] border border-brand-500/20'
              : 'text-zinc-500 group-hover:text-white group-hover:bg-white/5'
          }`}>
            <Compass size={24} strokeWidth={1.5} />
          </div>
        </Link>

        {/* Create (Center Prominent) */}
        <button className="flex flex-col items-center justify-center -mt-6 group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-300 to-brand-500 text-brand-950 flex items-center justify-center shadow-[0_4px_20px_-4px_rgba(245,196,48,0.5)] border-2 border-black group-active:scale-95 transition-all duration-200 group-hover:shadow-[0_4px_25px_-4px_rgba(245,196,48,0.7)]">
            <Plus size={28} strokeWidth={2.5} />
          </div>
        </button>

        {/* Messages */}
        <Link href="/messages" className="flex flex-col items-center gap-1 w-14 group">
          <div className={`relative p-1.5 rounded-xl transition-all duration-300 group-hover:scale-105 ${
            pathname === '/messages'
              ? 'bg-zinc-800/50 text-brand-400 shadow-[0_0_15px_-3px_rgba(245,196,48,0.3)] border border-brand-500/20'
              : 'text-zinc-500 group-hover:text-white group-hover:bg-white/5'
          }`}>
            <MessageSquare size={24} strokeWidth={1.5} />
            {/* Badge */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-black"></span>
          </div>
        </Link>

        {/* Profile */}
        <Link href={user?.id ? `/profile/builder/${user?.id}` : '/profile/builder'} className="flex flex-col items-center gap-1 w-14 group">
          <div className={`relative p-1.5 rounded-xl transition-all duration-300 group-hover:scale-105 ${
            pathname?.startsWith('/profile')
              ? 'bg-zinc-800/50 text-brand-400 shadow-[0_0_15px_-3px_rgba(245,196,48,0.3)] border border-brand-500/20'
              : 'text-zinc-500 group-hover:text-white group-hover:bg-white/5'
          }`}>
            <User size={24} strokeWidth={1.5} />
          </div>
        </Link>
      </div>
    </nav>
  );
}
