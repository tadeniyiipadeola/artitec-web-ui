# Collapsible Hierarchy Sidebar - Implementation

## Feature Overview

The hierarchy tree sidebar can now be collapsed/expanded with a toggle button, giving users more screen space when needed.

## What Was Added

### 1. Collapse Toggle Button
- **Positioned on the right edge** of the sidebar (not at the top)
- Located at `top-20` (80px from top) for convenient access
- Extends slightly beyond the sidebar border (`-right-3`)
- Pill-shaped button with rounded right edge
- ChevronLeft icon that rotates 180° when collapsed
- Smooth transitions on all state changes
- Shadow effect for depth (`shadow-lg`)

### 2. Collapsible Sidebar States

**Expanded (default):**
- Width: `320px` (w-80)
- Shows full hierarchy tree
- Search bar visible
- All state/city/community nodes visible
- Footer with "Last Synced" status

**Collapsed:**
- Width: `48px` (w-12)
- Only toggle button visible
- All content hidden
- Sidebar takes minimal space

### 3. Smooth Animations
- Sidebar width transitions over 300ms
- Icon rotation animated
- CSS: `transition-all duration-300`

## Changes Made

### Files Modified

**src/components/scrapers/builder/HierarchyTree.tsx**
- Added `isCollapsed` and `onToggleCollapse` props
- Added `ChevronLeft` icon import
- Created collapse toggle button section
- Wrapped main content in conditional `{!isCollapsed && <>...</>}`
- Added dynamic width classes based on collapsed state

**src/app/(all_pages)/developer/scrapers/[name]/page.tsx**
- Added `sidebarCollapsed` state: `useState(false)`
- Passed `isCollapsed={sidebarCollapsed}` prop to HierarchyTree
- Passed `onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}` callback

## Code Structure

```tsx
<aside className={`relative ... ${isCollapsed ? 'w-12' : 'w-80'}`}>
  {/* Toggle Button - Positioned on right edge, always visible */}
  <button
    className="absolute top-20 -right-3 z-10 w-6 h-12 bg-[#0a0a0c] border border-zinc-800/40 rounded-r-md ..."
    onClick={onToggleCollapse}
  >
    <ChevronLeft className={isCollapsed ? 'rotate-180' : ''} />
  </button>

  {/* Content - Hidden When Collapsed */}
  {!isCollapsed && <>
    <div>{/* Search Bar */}</div>
    <div>{/* Tree Content */}</div>
    <div>{/* Footer */}</div>
  </>}
</aside>
```

## Usage

### For Users
1. Click the chevron button at the top of the sidebar to collapse
2. Click again to expand
3. State persists during the session (resets on page reload)

### For Developers

**Props Added to HierarchyTree:**
```typescript
interface HierarchyTreeProps {
  // ... existing props
  isCollapsed?: boolean;          // Controls sidebar state
  onToggleCollapse?: () => void;  // Callback to toggle state
}
```

**Example Usage:**
```tsx
const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

<HierarchyTree
  builderName="perry-homes"
  scraperService={scraperService}
  isCollapsed={sidebarCollapsed}
  onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
  // ... other props
/>
```

## Future Enhancements

### Possible Improvements:
1. **Persist collapsed state** - Store in localStorage
   ```typescript
   const [collapsed, setCollapsed] = useState(
     () => localStorage.getItem('sidebar-collapsed') === 'true'
   );

   const handleToggle = () => {
     const newState = !collapsed;
     setCollapsed(newState);
     localStorage.setItem('sidebar-collapsed', String(newState));
   };
   ```

2. **Keyboard shortcut** - e.g., `Ctrl+B` to toggle
   ```typescript
   useEffect(() => {
     const handleKeyPress = (e: KeyboardEvent) => {
       if (e.ctrlKey && e.key === 'b') {
         setSidebarCollapsed(prev => !prev);
       }
     };
     window.addEventListener('keydown', handleKeyPress);
     return () => window.removeEventListener('keydown', handleKeyPress);
   }, []);
   ```

3. **Tooltip when collapsed** - Show community names on hover
4. **Mini icons when collapsed** - Show state/city icons in vertical list
5. **Resize handle** - Allow manual dragging to resize sidebar

## Testing

Tested successfully at: http://localhost:3000/developer/scrapers/perry-homes

**Test Cases:**
- ✅ Sidebar toggles between expanded (320px) and collapsed (48px)
- ✅ Icon rotates smoothly
- ✅ Content hides when collapsed
- ✅ Toggle button always visible
- ✅ Transitions are smooth (300ms)
- ✅ Page layout adjusts correctly
- ✅ Works with Perry Homes, Lennar, Toll Brothers (builder-agnostic)

## Design Details

**Toggle Button Position:**
- Position: `absolute`
- Top offset: `80px` (top-20)
- Right offset: `-12px` (-right-3, extends beyond sidebar)
- Z-index: `10` (floats above content)

**Colors:**
- Background: `bg-[#0a0a0c]` (matches sidebar)
- Border: `border-zinc-800/40`
- Text color: `text-zinc-500` → `text-zinc-300` on hover
- Hover background: `bg-zinc-800/50`
- Shadow: `shadow-lg` for depth

**Dimensions:**
- Sidebar expanded width: `320px` (w-80)
- Sidebar collapsed width: `48px` (w-12)
- Toggle button width: `24px` (w-6)
- Toggle button height: `48px` (h-12)
- Icon size: `14px` (w-3.5 h-3.5)
- Border radius: `rounded-r-md` (only right side rounded)

**Animation:**
- Transition: `all` properties
- Duration: `300ms`
- Easing: default (ease)
- Icon rotation: `0deg` → `180deg`
