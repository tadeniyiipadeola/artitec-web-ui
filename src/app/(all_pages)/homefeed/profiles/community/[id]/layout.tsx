'use client';

import { ReactNode, use } from 'react';
import { usePathname } from 'next/navigation';

interface LayoutProps {
  children: ReactNode;
  params: Promise<{ id: string }>;
}

export default function CommunityLayout({ children, params }: LayoutProps) {
  const pathname = usePathname();
  const { id: communityId } = use(params);

  // Check if we're on an admin page - if so, don't render wrapper
  // The admin layout will provide its own structure
  const isAdminPage = pathname?.includes('/admin');

  // For admin pages, just return children without wrapper
  if (isAdminPage) {
    return <>{children}</>;
  }

  // For regular community pages, the page component will handle sidebar
  return <>{children}</>;
}
