# 🎨 Artitec Theme System Guide

## ✅ What's Been Implemented

### 1. **Dynamic Theme Switching**
- Layout updated to remove hardcoded `dark` class
- Theme now responds to user preference via ThemeToggle button
- Theme preference saved to localStorage as 'artitec-theme'

### 2. **Dark Mode Colors**
Added to `src/app/globals.css`:
```css
.dark {
  --background: #0a0a0a;
  --foreground: #ededed;
}
```

### 3. **ThemeToggle Component**
Created at `src/components/ThemeToggle.tsx`
- Shows Sun icon in dark mode
- Shows Moon icon in light mode
- Added to ArtitecHeader (visible on all pages)

---

## 🚀 How to Use

### For Users
Click the theme toggle button in the top-right corner of the header to switch between light and dark modes.

### For Developers

#### Using Dark Mode in Components

Use Tailwind's `dark:` variant in your className:

```tsx
// Background colors
<div className="bg-white dark:bg-gray-900">

// Text colors
<p className="text-gray-900 dark:text-gray-100">

// Borders
<div className="border border-gray-200 dark:border-gray-700">

// Hover states
<button className="hover:bg-gray-100 dark:hover:bg-gray-800">
```

#### Accessing Theme in JavaScript

```tsx
import { useTheme } from '@/contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
```

---

## 📋 Components Updated

1. ✅ `src/app/layout.tsx` - Removed hardcoded dark class
2. ✅ `src/app/globals.css` - Added dark mode color variables
3. ✅ `src/components/ThemeToggle.tsx` - Created theme toggle button
4. ✅ `src/components/ArtitecHeader.tsx` - Added ThemeToggle and dark mode support

---

## 🎨 Color System

### Light Mode
- Background: `#ffffff` (white)
- Foreground: `#171717` (dark gray)
- Off-white: `#FAFAF5`

### Dark Mode
- Background: `#0a0a0a` (near black)
- Foreground: `#ededed` (light gray)
- Off-white equivalent: `#18181b` (dark zinc)

### Brand Colors (Same in both modes)
- Gold Primary: `#f5c430`
- Gold Light: `#FFEFB5`
- Gold Deep: `#B88A21`

---

## 🔧 Next Steps

To fully support dark mode across your app, you'll need to add `dark:` variants to:

1. **Home Feed Page** (`src/app/(all_pages)/homefeed/page.tsx`)
2. **Explore Page** (`src/app/(all_pages)/explore/page.tsx`)
3. **Activity Page** (`src/app/(all_pages)/activity/page.tsx`)
4. **Community Pages** (`src/app/(all_pages)/homefeed/profiles/community/[id]/page.tsx`)
5. **Sidebar** (`src/components/ArtitecSideNav.tsx`)
6. **Mobile Bottom Nav** (`src/components/MobileBottomNav.tsx`)

### Example Update Pattern

```tsx
// Before
<div className="bg-white border border-gray-200 text-gray-900">

// After
<div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100">
```

---

## 💡 Tips

1. **Test both modes** - Always check your changes in both light and dark mode
2. **Use semantic colors** - Prefer `bg-white dark:bg-gray-900` over specific hex codes
3. **Consistent contrast** - Ensure text is readable in both modes
4. **Brand colors** - The gold brand colors (#f5c430) work well in both modes

---

## 🐛 Troubleshooting

**Theme not switching?**
- Make sure you're using the latest code
- Clear browser cache and localStorage
- Check that components have `dark:` variants

**Flash of wrong theme on load?**
- This is normal on first load
- The ThemeProvider loads theme from localStorage after mount

**Theme not persisting?**
- Check browser console for localStorage errors
- Ensure cookies/storage are enabled

---

## 📚 Resources

- [Tailwind CSS Dark Mode Docs](https://tailwindcss.com/docs/dark-mode)
- [Next.js Themes](https://nextjs.org/docs/basic-features/theme)
- Project: `src/contexts/ThemeContext.tsx`

---

**Last Updated:** December 27, 2024
**Version:** 1.0.0
