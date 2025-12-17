# Artitec UI Components

Reusable UI components with the signature "bubbly" design system extracted from the homefeed page.

## Card Components

The Card component system provides consistent styling with rounded corners, soft shadows, and light borders across the entire application.

### Installation

```tsx
import { Card, CardPost, CardSection } from '@/components/ui/Card';
```

### Components

#### `<Card>`

Base card component with customizable variants and padding.

**Props:**
- `variant?: 'default' | 'rounded' | 'compact' | 'minimal'` - Visual style
- `padding?: 'none' | 'sm' | 'md' | 'lg'` - Padding size
- `noShadow?: boolean` - Remove shadow
- `noBorder?: boolean` - Remove border
- `onClick?: () => void` - Makes card clickable
- `className?: string` - Additional CSS classes

**Examples:**

```tsx
// Default card - rounded-2xl with p-5
<Card>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>

// Extra rounded card - rounded-3xl
<Card variant="rounded">
  Post-style content
</Card>

// Compact card - rounded-xl with p-3
<Card variant="compact">
  Compact content
</Card>

// Clickable card
<Card onClick={() => console.log('clicked')}>
  Click me!
</Card>

// Custom padding
<Card padding="none">
  <img src="..." />
  <div className="p-6">Custom padding content</div>
</Card>
```

#### `<CardPost>`

Optimized for post/feed content with `rounded-3xl` and `overflow-hidden`.

**Examples:**

```tsx
<CardPost>
  <img src="post-image.jpg" className="w-full" />
  <div className="p-4">
    <h3 className="font-semibold">Post Title</h3>
    <p>Post description...</p>
  </div>
</CardPost>
```

#### `<CardSection>`

Card with optional title header and action button.

**Props:**
- `title?: string` - Section title
- `action?: React.ReactNode` - Action button/link
- `padding?: CardPadding` - Content padding

**Examples:**

```tsx
// With title only
<CardSection title="Trending Communities">
  <div>Community list...</div>
</CardSection>

// With title and action
<CardSection
  title="Suggested Builders"
  action={<button className="text-gold-400">View All</button>}
>
  <div>Builder list...</div>
</CardSection>

// No title, just styled content
<CardSection>
  <div>Content without header</div>
</CardSection>
```

#### `<CardAnalytics>`

Subtle card for analytics/metrics with `rounded-xl` and lighter border.

**Examples:**

```tsx
<CardAnalytics>
  <div className="space-y-4">
    <div>
      <span className="text-xs text-gray-500">Total Engagement</span>
      <div className="text-2xl font-bold text-gray-900">12.8k</div>
    </div>
    <div className="h-px bg-gray-100 w-full"></div>
    <div>More analytics...</div>
  </div>
</CardAnalytics>
```

#### `<CardNavButton>`

Navigation button styled as a card with active state.

**Props:**
- `onClick?: () => void` - Click handler
- `active?: boolean` - Active state
- `className?: string` - Additional classes

**Examples:**

```tsx
<CardNavButton onClick={() => router.push('/explore')} active={true}>
  <svg className="w-5 h-5">...</svg>
  Explore
</CardNavButton>

<CardNavButton onClick={() => router.push('/saved')} active={false}>
  <svg className="w-5 h-5">...</svg>
  Saved Projects
</CardNavButton>
```

#### `<CardMetric>`

Compact metric display card with label and value.

**Props:**
- `label: string` - Metric label
- `value: string` - Metric value
- `className?: string` - Additional classes

**Examples:**

```tsx
<CardMetric label="Search Volume" value="12.5k /mo" />
<CardMetric label="Avg. Price" value="$840k ▲" />
```

#### `<CardStories>`

Horizontal scrolling container for stories/avatars.

**Examples:**

```tsx
<CardStories>
  {stories.map(story => (
    <div key={story.id} className="flex flex-col items-center gap-2">
      <img src={story.avatar} className="w-16 h-16 rounded-xl" />
      <span className="text-xs">{story.name}</span>
    </div>
  ))}
</CardStories>
```

#### `<CardLoading>`

Loading state card with pulse animation.

**Examples:**

```tsx
{isLoading ? (
  <CardLoading />
) : (
  <Card>Loaded content</Card>
)}
```

## Design Tokens

The "bubbly" design system uses these core styles:

### Border Radius
- `rounded-lg` (8px) - Minimal variant
- `rounded-xl` (12px) - Compact variant, analytics
- `rounded-2xl` (16px) - Default cards
- `rounded-3xl` (24px) - Posts, rounded variant

### Shadows
- `shadow-sm` - Standard soft shadow
- `shadow-md` - Hover state (for interactive cards)
- `shadow-gold-400/20` - Gold accent shadow (for CTA buttons)

### Borders
- `border border-gray-100` - Standard light border
- `border border-gray-200` - Slightly darker (analytics)

### Backgrounds
- `bg-white` - All cards
- `bg-gray-50` - Nested elements (metrics, inputs)

## Best Practices

1. **Choose the right variant:**
   - `default` - General content (sidebars, sections)
   - `rounded` - Posts, featured content
   - `compact` - Lists, smaller components
   - `minimal` - Subtle containers

2. **Maintain consistency:**
   - Use the same variant for similar content types
   - Stick to the predefined padding sizes
   - Don't mix too many variants on one page

3. **Accessibility:**
   - Use `onClick` prop instead of wrapping in `<button>`
   - Ensure sufficient color contrast
   - Add proper ARIA labels for interactive cards

4. **Performance:**
   - Components are already optimized
   - Use `CardLoading` for skeleton states
   - Avoid deeply nested cards

## Migration Guide

To migrate existing hardcoded card styles:

**Before:**
```tsx
<div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
  Content
</div>
```

**After:**
```tsx
<Card>
  Content
</Card>
```

**Before:**
```tsx
<div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
  <img src="..." />
  <div className="p-4">Content</div>
</div>
```

**After:**
```tsx
<CardPost>
  <img src="..." />
  <div className="p-4">Content</div>
</CardPost>
```

## Examples from Homefeed

See the original implementation in `/src/app/homefeed/page.tsx`:

- **Stories Bar**: `CardStories` (line 277)
- **Posts**: `CardPost` (line 442)
- **Trending Communities**: `CardSection` (line 331)
- **Suggested Builders**: `CardSection` (line 379)
- **Analytics**: `CardAnalytics` (line 226)
- **Navigation**: `CardNavButton` (line 186-212)
