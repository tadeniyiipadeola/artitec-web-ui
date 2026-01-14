import { LucideIcon } from 'lucide-react';
import { UserRole } from './api';

export type NavigationContext =
  | 'platform'      // Main platform pages (feed, explore, activity)
  | 'builder'       // Builder profile pages
  | 'community'     // Community profile pages
  | 'buyer'         // Buyer profile pages
  | 'corporate'     // Corporate management pages
  | 'sales_rep';    // Sales representative pages

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: number | string;
  roles?: UserRole[];  // If specified, only show for these roles
  requiresOwnership?: boolean;  // Only show when viewing own profile
  excludeForOwnership?: boolean; // Hide when viewing own profile
}

export interface NavigationSection {
  id: string;
  title?: string;
  items: NavigationItem[];
  roles?: UserRole[];  // If specified, only show section for these roles
  contexts?: NavigationContext[];  // If specified, only show in these contexts
  requiresOwnership?: boolean;
}

export interface ProfileData {
  id: string;
  public_id?: string;
  name: string;
  title?: string;
  role?: UserRole;
  avatar?: string;
  logo?: string;
  subtitle?: string;
}

export interface SideNavCompositionProps {
  user: any;
  activePage?: string;
  currentContext: NavigationContext;
  profileData?: ProfileData;
  isOwnProfile?: boolean;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}
