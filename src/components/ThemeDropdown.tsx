'use client';

import { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/customer/ThemeContext';
import { Moon, Sun, Monitor, Check, Palette } from 'lucide-react';

export default function ThemeDropdown() {
  const { theme: currentTheme, toggleTheme } = useTheme();
  const [showDropdown, setShowDropdown] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(currentTheme === 'dark' ? 'dark' : 'light');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync local state with theme context
  useEffect(() => {
    setTheme(currentTheme === 'dark' ? 'dark' : 'light');
  }, [currentTheme]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  // Handle theme change
  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    setShowDropdown(false);

    // For now, we only support light/dark (not system)
    if (newTheme === 'system') {
      // TODO: Implement system preference detection
      if (currentTheme === 'light') {
        // Already light, do nothing
      } else {
        toggleTheme();
      }
    } else if (newTheme === 'dark' && currentTheme === 'light') {
      toggleTheme();
    } else if (newTheme === 'light' && currentTheme === 'dark') {
      toggleTheme();
    }
  };

  const themes = [
    { id: 'light', label: 'Light', icon: Sun, description: 'Clean and bright' },
    { id: 'dark', label: 'Dark', icon: Moon, description: 'Easy on the eyes' },
    { id: 'system', label: 'System', icon: Monitor, description: 'Follow system' },
  ];

  const currentThemeOption = themes.find(t => t.id === theme) || themes[0];
  const CurrentIcon = currentThemeOption.icon;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-zinc-800 transition-colors"
        title="Appearance"
      >
        <Palette size={16} />
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute right-0 mt-2 w-64 bg-[#0F1117] border border-gray-800 rounded-lg shadow-xl overflow-hidden z-50">
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-800/50">
            <h3 className="text-sm font-semibold text-white">Appearance</h3>
            <p className="text-xs text-gray-400 mt-0.5">Choose your theme</p>
          </div>

          {/* Theme Options */}
          <div className="p-2">
            {themes.map((themeOption) => {
              const Icon = themeOption.icon;
              const isSelected = theme === themeOption.id;

              return (
                <button
                  key={themeOption.id}
                  onClick={() => handleThemeChange(themeOption.id as 'light' | 'dark' | 'system')}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isSelected
                      ? 'bg-brand-400/20 text-brand-400'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={18} className={isSelected ? 'text-brand-400' : ''} />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">{themeOption.label}</p>
                    <p className="text-xs opacity-75">{themeOption.description}</p>
                  </div>
                  {isSelected && (
                    <Check size={16} className="text-brand-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
