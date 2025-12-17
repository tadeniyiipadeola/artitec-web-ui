'use client';

/**
 * ARTITEC CARD COMPONENTS - Reusable "Bubbly" Border Styling
 *
 * Extracted from homefeed page design for consistent styling across the app.
 * Features the signature "bubbly" look with rounded corners, soft shadows, and light borders.
 *
 * Usage:
 * ```tsx
 * import { Card, CardPost, CardSection } from '@/components/ui/Card';
 *
 * <Card>Content</Card>
 * <Card variant="rounded">Extra rounded content</Card>
 * <CardPost>Post content with rounded-3xl</CardPost>
 * <CardSection title="Section Title">Section content</CardSection>
 * ```
 */

import React from 'react';

// MARK: - Types

export type CardVariant = 'default' | 'rounded' | 'compact' | 'minimal';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
}

interface CardProps extends BaseCardProps {
  /**
   * Visual variant of the card
   * - default: rounded-2xl with standard padding (p-5)
   * - rounded: rounded-3xl for post-style cards (p-5)
   * - compact: rounded-xl with less padding (p-3)
   * - minimal: rounded-lg with minimal styling
   */
  variant?: CardVariant;
  /**
   * Custom padding override
   * - none: no padding
   * - sm: p-3
   * - md: p-4
   * - lg: p-5
   */
  padding?: CardPadding;
  /**
   * Remove shadow (default: false)
   */
  noShadow?: boolean;
  /**
   * Remove border (default: false)
   */
  noBorder?: boolean;
  /**
   * Click handler for interactive cards
   */
  onClick?: () => void;
}

interface CardSectionProps extends BaseCardProps {
  /**
   * Optional section title
   */
  title?: string;
  /**
   * Optional action element (button, link, etc.)
   */
  action?: React.ReactNode;
  /**
   * Custom padding (default: p-5)
   */
  padding?: CardPadding;
}

// MARK: - Card Component

/**
 * Base Card component with "bubbly" styling
 *
 * @example
 * <Card>Basic card content</Card>
 * <Card variant="rounded">Post-style card</Card>
 * <Card variant="compact">Compact card</Card>
 * <Card padding="none">No padding card</Card>
 * <Card onClick={() => console.log('clicked')}>Clickable card</Card>
 */
export function Card({
  children,
  variant = 'default',
  padding,
  noShadow = false,
  noBorder = false,
  className = '',
  onClick,
}: CardProps) {
  // Base styles - always applied (glassmorphic)
  const baseStyles = 'bg-white/70 backdrop-blur-sm';

  // Variant styles
  const variantStyles: Record<CardVariant, string> = {
    default: 'rounded-2xl',
    rounded: 'rounded-3xl',
    compact: 'rounded-xl',
    minimal: 'rounded-lg',
  };

  // Padding styles
  const paddingStyles: Record<CardPadding, string> = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
  };

  // Default padding based on variant
  const defaultPadding: Record<CardVariant, CardPadding> = {
    default: 'lg',
    rounded: 'lg',
    compact: 'sm',
    minimal: 'md',
  };

  // Shadow styles
  const shadowStyles = noShadow ? '' : 'shadow-sm';

  // Border styles
  const borderStyles = noBorder ? '' : 'border border-gray-100';

  // Interactive styles
  const interactiveStyles = onClick
    ? 'cursor-pointer hover:shadow-md transition-shadow duration-200'
    : '';

  // Combine all styles
  const combinedStyles = [
    baseStyles,
    variantStyles[variant],
    paddingStyles[padding ?? defaultPadding[variant]],
    shadowStyles,
    borderStyles,
    interactiveStyles,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const Component = onClick ? 'button' : 'div';

  return (
    <Component className={combinedStyles} onClick={onClick}>
      {children}
    </Component>
  );
}

// MARK: - Specialized Card Components

/**
 * Card optimized for post content (rounded-3xl, overflow-hidden)
 *
 * @example
 * <CardPost>
 *   <img src="..." />
 *   <div className="p-4">Post content</div>
 * </CardPost>
 */
export function CardPost({ children, className = '' }: BaseCardProps) {
  return (
    <Card variant="rounded" padding="none" className={`overflow-hidden ${className}`}>
      {children}
    </Card>
  );
}

/**
 * Card with optional title and action button
 *
 * @example
 * <CardSection title="Trending Communities" action={<button>View All</button>}>
 *   Section content here
 * </CardSection>
 */
export function CardSection({ children, title, action, padding = 'lg', className = '' }: CardSectionProps) {
  const paddingStyles: Record<CardPadding, string> = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
  };

  return (
    <Card padding="none" className={className}>
      {title || action ? (
        <div className={`flex items-center justify-between ${paddingStyles[padding]} ${!children ? '' : 'border-b border-gray-100'}`}>
          {title && <h3 className="text-lg font-medium text-gray-900 tracking-tight">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      ) : null}
      {children && <div className={paddingStyles[padding]}>{children}</div>}
    </Card>
  );
}

/**
 * Analytics card with subtle styling
 *
 * @example
 * <CardAnalytics>
 *   <div className="text-2xl font-bold">12.8k</div>
 *   <div className="text-sm text-gray-500">Total Engagement</div>
 * </CardAnalytics>
 */
export function CardAnalytics({ children, className = '' }: BaseCardProps) {
  return (
    <div className={`bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200 p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

/**
 * Navigation button styled as a card
 *
 * @example
 * <CardNavButton onClick={() => router.push('/explore')} active={false}>
 *   <svg>...</svg>
 *   Explore
 * </CardNavButton>
 */
export function CardNavButton({
  children,
  onClick,
  active = false,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}) {
  const baseStyles = 'w-full flex items-center gap-3 px-3 py-3 text-lg rounded-lg transition-all';
  const activeStyles = active
    ? 'font-medium text-gray-900 bg-white/70 backdrop-blur-sm shadow-sm border border-gray-100'
    : 'font-normal text-gray-600 hover:bg-white/60 hover:shadow-sm hover:border-gray-100 border border-transparent';

  return (
    <button className={`${baseStyles} ${activeStyles} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}

/**
 * Metric card with label and value
 *
 * @example
 * <CardMetric label="Search Volume" value="12.5k /mo" />
 */
export function CardMetric({ label, value, className = '' }: { label: string; value: string; className?: string }) {
  return (
    <div className={`bg-gray-50/50 backdrop-blur-sm rounded-lg p-3 border border-gray-100/50 ${className}`}>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">{label}</p>
          <p className="text-sm font-semibold text-gray-800">{value}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Stories container with horizontal scroll
 *
 * @example
 * <CardStories>
 *   {stories.map(story => <StoryItem key={story.id} story={story} />)}
 * </CardStories>
 */
export function CardStories({ children, className = '' }: BaseCardProps) {
  return (
    <Card padding="md" className={`overflow-x-auto scrollbar-hide ${className}`}>
      <div className="flex gap-6 min-w-max px-2">{children}</div>
    </Card>
  );
}

/**
 * Loading card with pulse animation
 *
 * @example
 * <CardLoading />
 */
export function CardLoading({ className = '' }: { className?: string }) {
  return (
    <Card className={className}>
      <div className="animate-pulse space-y-4">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </Card>
  );
}

// MARK: - Export all components
export default Card;
