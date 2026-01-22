'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Initialize theme from localStorage or default to light
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('artitec-theme') as Theme;
      return savedTheme || 'light';
    }
    return 'light';
  });

  // Apply theme class on mount and whenever theme changes
  useEffect(() => {
    const root = document.documentElement;

    // Remove both classes first to ensure clean state
    root.classList.remove('light', 'dark');

    // Add the current theme class
    root.classList.add(theme);

    console.log('Theme applied:', theme);
    console.log('HTML classes:', root.className);
  }, [theme]);

  // Initialize theme on mount from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('artitec-theme') as Theme;
      if (savedTheme && savedTheme !== theme) {
        setThemeState(savedTheme);
      }
    }
  }, []);

  const handleSetTheme = (newTheme: Theme) => {
    console.log('setTheme called with:', newTheme);
    setThemeState(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('artitec-theme', newTheme);
    }
  };

  const toggleTheme = () => {
    console.log('toggleTheme called, current theme:', theme);
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    console.log('Switching to:', newTheme);
    handleSetTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: handleSetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
