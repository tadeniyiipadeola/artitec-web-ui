import {
  Home,
  Search,
  BarChart2,
  Users,
  Mail,
  Calendar,
  User,
  FileText,
  Briefcase,
  Phone,
  MessageSquare,
  Building2,
  MapPin,
  Info,
  Image,
  LucideIcon,
} from 'lucide-react';
import { NavigationSection, NavigationContext } from '@/types/navigation';

/**
 * Platform Navigation - Main application pages
 * Shown in: Main platform context
 */
export const platformNavigation: NavigationSection = {
  id: 'platform',
  title: 'Platform',
  contexts: ['platform'],
  items: [
    {
      id: 'feed',
      label: 'Home Feed',
      href: '/feed',
      icon: Home,
    },
    {
      id: 'explore',
      label: 'Explore',
      href: '/explore',
      icon: Search,
    },
    {
      id: 'activity',
      label: 'Activity',
      href: '/activity',
      icon: BarChart2,
    },
  ],
};

/**
 * Builder Profile Navigation
 * Shown in: Builder profile context
 */
export const builderProfileNavigation: NavigationSection = {
  id: 'builder-profile',
  title: 'Builder Profile',
  contexts: ['builder'],
  items: [
    {
      id: 'builder-feed',
      label: 'Feed',
      href: '/profile/builder/:id',
      icon: Home,
    },
    {
      id: 'home-plans',
      label: 'Home Plans',
      href: '/profile/builder/:id/home-plans',
      icon: Building2,
    },
    {
      id: 'available-homes',
      label: 'Available Homes',
      href: '/profile/builder/:id/available-homes',
      icon: MapPin,
    },
    {
      id: 'builder-communities',
      label: 'Communities',
      href: '/profile/builder/:id/communities',
      icon: Users,
    },
    {
      id: 'builder-about',
      label: 'About',
      href: '/profile/builder/:id/about',
      icon: Info,
    },
    {
      id: 'builder-messages',
      label: 'Messages',
      href: '/profile/builder/:id/messages',
      icon: MessageSquare,
      requiresOwnership: true,
    },
  ],
};

/**
 * Corporate Management Profile Navigation
 * Shown in: Corporate management context
 */
export const corporateProfileNavigation: NavigationSection = {
  id: 'corporate-profile',
  title: 'My Profile',
  contexts: ['corporate'],
  items: [
    {
      id: 'corporate-about',
      label: 'About',
      href: '/profile/corporate-management/:id',
      icon: Info,
    },
    {
      id: 'corporate-experience',
      label: 'Experience',
      href: '/profile/corporate-management/:id/experience',
      icon: Briefcase,
    },
    {
      id: 'corporate-contact',
      label: 'Contact',
      href: '/profile/corporate-management/:id/contact',
      icon: Phone,
    },
    {
      id: 'corporate-messages',
      label: 'Messages',
      href: '/profile/corporate-management/:id/messages',
      icon: MessageSquare,
      requiresOwnership: true,
    },
  ],
};

/**
 * Community Profile Navigation
 * Shown in: Community context
 */
export const communityProfileNavigation: NavigationSection = {
  id: 'community-profile',
  title: 'Community Profile',
  contexts: ['community'],
  items: [
    {
      id: 'community-feed',
      label: 'Feed',
      href: '/profile/community/:id',
      icon: Home,
    },
    {
      id: 'community-about',
      label: 'About',
      href: '/profile/community/:id/about',
      icon: Info,
    },
    {
      id: 'community-members',
      label: 'Members',
      href: '/profile/community/:id/members',
      icon: Users,
    },
    {
      id: 'community-events',
      label: 'Events',
      href: '/profile/community/:id/events',
      icon: Calendar,
    },
    {
      id: 'community-photos',
      label: 'Photos',
      href: '/profile/community/:id/photos',
      icon: Image,
    },
  ],
};

/**
 * Buyer Profile Navigation
 * Shown in: Buyer profile context
 */
export const buyerProfileNavigation: NavigationSection = {
  id: 'buyer-profile',
  title: 'My Profile',
  contexts: ['buyer'],
  items: [
    {
      id: 'buyer-about',
      label: 'About',
      href: '/profile/:id',
      icon: User,
    },
    {
      id: 'buyer-saved-homes',
      label: 'Saved Homes',
      href: '/profile/:id/saved-homes',
      icon: Building2,
      requiresOwnership: true,
    },
    {
      id: 'buyer-messages',
      label: 'Messages',
      href: '/profile/:id/messages',
      icon: MessageSquare,
      requiresOwnership: true,
    },
  ],
};

/**
 * Sales Representative Navigation
 * Shown in: Sales rep context
 * For: sales_rep role
 */
export const salesRepNavigation: NavigationSection = {
  id: 'sales-rep',
  title: 'Sales Dashboard',
  contexts: ['sales_rep', 'builder'],
  roles: ['sales_rep'],
  items: [
    {
      id: 'sales-dashboard',
      label: 'Dashboard',
      href: '/profile/builder/sales-rep',
      icon: Home,
    },
    {
      id: 'sales-leads',
      label: 'Leads',
      href: '/profile/builder/sales-rep/leads',
      icon: Users,
    },
    {
      id: 'sales-properties',
      label: 'Properties',
      href: '/profile/builder/sales-rep/properties',
      icon: Building2,
    },
    {
      id: 'sales-tours',
      label: 'Tour Requests',
      href: '/profile/builder/sales-rep/tours',
      icon: Calendar,
    },
    {
      id: 'sales-messages',
      label: 'Messages',
      href: '/profile/builder/sales-rep/messages',
      icon: MessageSquare,
    },
  ],
};

/**
 * Administrator Navigation
 * Shown for: community_admin and admin roles
 */
export const administratorNavigation: NavigationSection = {
  id: 'administrator',
  title: 'Administrator',
  roles: ['community_admin', 'admin'],
  contexts: ['platform', 'community'],
  items: [
    {
      id: 'admin-mail',
      label: 'Mail',
      href: '/admin/mail',
      icon: Mail,
    },
    {
      id: 'admin-timeline',
      label: 'Timeline',
      href: '/admin/timeline',
      icon: Calendar,
    },
    {
      id: 'admin-about',
      label: 'About',
      href: '/profile/:id',
      icon: Info,
    },
    {
      id: 'admin-photos',
      label: 'Photos',
      href: '/admin/photos',
      icon: Image,
    },
    {
      id: 'admin-events',
      label: 'Community Events',
      href: '/admin/events',
      icon: Calendar,
    },
  ],
};

/**
 * Communities Section Navigation
 * Shown in: Platform context, for all users
 */
export const communitiesNavigation: NavigationSection = {
  id: 'communities',
  title: 'Communities',
  contexts: ['platform'],
  items: [], // Dynamic - populated from user's communities
};

/**
 * Get all navigation sections for a given context and role
 */
export function getNavigationSections(
  context: NavigationContext,
  userRole?: string
): NavigationSection[] {
  const allSections = [
    platformNavigation,
    builderProfileNavigation,
    salesRepNavigation,
    corporateProfileNavigation,
    communityProfileNavigation,
    buyerProfileNavigation,
    administratorNavigation,
    communitiesNavigation,
  ];

  return allSections.filter((section) => {
    // Filter by context
    if (section.contexts && !section.contexts.includes(context)) {
      return false;
    }

    // Filter by role
    if (section.roles && userRole && !section.roles.includes(userRole as any)) {
      return false;
    }

    return true;
  });
}

/**
 * Replace :id placeholder with actual ID in href
 */
export function resolveNavHref(href: string, id?: string): string {
  if (!id) return href;
  return href.replace(':id', id);
}
