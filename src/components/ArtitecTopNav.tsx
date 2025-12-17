'use client';

/**
 * ARTITEC TOP NAVIGATION
 *
 * Reusable top navigation bar matching iOS design
 * - Centered Artitec logo with gold gradient text
 * - Optional trailing content (settings, notifications)
 * - White background with subtle shadow
 */

import { ReactNode } from 'react';
import Image from 'next/image';

interface ArtitecTopNavProps {
  showLogo?: boolean;
  title?: string;
  subtitle?: string;
  trailing?: ReactNode;
}

export default function ArtitecTopNav({
  showLogo = true,
  title,
  subtitle,
  trailing,
}: ArtitecTopNavProps) {
  return (
    <div className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-gray-100 shadow-sm supports-[backdrop-filter]:bg-white/50">
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        {/* Logo + Brand Name */}
        {showLogo && (
          <div className="flex items-center gap-2.5">
            <Image
              src="/artitec_logo.png"
              alt="Artitec logo"
              width={40}
              height={40}
              className="h-10 w-auto"
              priority
            />
            <span
              className="text-2xl font-serif tracking-wide bg-gradient-to-r from-gold-deep via-gold-mid to-gold-light bg-clip-text text-transparent"
              style={{
                fontFamily: "'MysterisVintage', serif",
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Artitec
            </span>
          </div>
        )}

        {/* Optional Title & Subtitle */}
        {title && !showLogo && (
          <div className="flex flex-col">
            <h1 className="text-base font-semibold text-gray-900">{title}</h1>
            {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
          </div>
        )}

        <div className="flex-1" />

        {/* Optional trailing content */}
        {trailing && <div className="flex items-center gap-4">{trailing}</div>}
      </div>
    </div>
  );
}

/* Convenience Exports */
export function ArtitecTopNavLogo({ trailing }: { trailing?: ReactNode }) {
  return <ArtitecTopNav showLogo={true} trailing={trailing} />;
}

export function ArtitecTopNavTitle({
  title,
  subtitle,
  trailing,
}: {
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
}) {
  return <ArtitecTopNav showLogo={false} title={title} subtitle={subtitle} trailing={trailing} />;
}
