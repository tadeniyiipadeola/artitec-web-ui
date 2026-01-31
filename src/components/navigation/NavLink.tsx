'use client';

import Link from 'next/link';
import { LucideIcon } from 'lucide-react';

interface NavLinkProps {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
  active?: boolean;
  collapsed?: boolean;
  badge?: number | string;
  onClick?: () => void;
}

export function NavLink({
  href,
  icon: Icon,
  children,
  active = false,
  collapsed = false,
  badge,
  onClick,
}: NavLinkProps) {
  const content = (
    <>
      <Icon className="h-5 w-5 flex-shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1">{children}</span>
          {badge !== undefined && (
            <span className="ml-auto rounded-full bg-brand-400 px-2 py-0.5 text-xs font-medium text-gray-900">
              {badge}
            </span>
          )}
        </>
      )}
    </>
  );

  const baseClasses = `
    flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium
    transition-colors relative group
    ${
      active
        ? 'bg-white/10 text-brand-400'
        : 'text-gray-300 hover:bg-white/5 hover:text-white'
    }
    ${collapsed ? 'justify-center' : ''}
  `;

  return (
    <Link href={href} className={baseClasses} onClick={onClick}>
      {content}
      {collapsed && (
        <div className="absolute left-full ml-2 hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white shadow-lg group-hover:block whitespace-nowrap z-50">
          {children}
        </div>
      )}
    </Link>
  );
}
