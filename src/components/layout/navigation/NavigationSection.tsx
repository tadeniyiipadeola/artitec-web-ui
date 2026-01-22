'use client';

import { NavigationSection as NavSectionType, NavigationItem } from '@/types/navigation';
import { NavLink } from './NavLink';
import { resolveNavHref } from '@/config/navigationConfig';

interface NavigationSectionProps {
  section: NavSectionType;
  activePage?: string;
  collapsed?: boolean;
  profileId?: string;
  isOwnProfile?: boolean;
  onItemClick?: () => void;
}

export function NavigationSection({
  section,
  activePage,
  collapsed = false,
  profileId,
  isOwnProfile = false,
  onItemClick,
}: NavigationSectionProps) {
  // Filter items based on ownership requirements
  const visibleItems = section.items.filter((item) => {
    if (item.requiresOwnership && !isOwnProfile) {
      return false;
    }
    if (item.excludeForOwnership && isOwnProfile) {
      return false;
    }
    return true;
  });

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1">
      {section.title && !collapsed && (
        <h3 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          {section.title}
        </h3>
      )}
      <nav className="space-y-1">
        {visibleItems.map((item) => (
          <NavLink
            key={item.id}
            href={resolveNavHref(item.href, profileId)}
            icon={item.icon}
            active={activePage === item.id}
            collapsed={collapsed}
            badge={item.badge}
            onClick={onItemClick}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
