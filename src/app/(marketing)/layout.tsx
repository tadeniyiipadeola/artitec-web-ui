import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Artitec - Premier Real Estate Platform',
  description: 'Connect buyers, builders, and communities on one powerful platform.',
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Main Content */}
      <main>{children}</main>
    </div>
  );
}
