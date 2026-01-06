'use client';

import { useState, useEffect } from 'react';
import { Palette, Moon, Sun, Monitor, Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function AppearancePage() {
  const { theme: currentTheme, toggleTheme } = useTheme();
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(currentTheme === 'dark' ? 'dark' : 'light');
  const [accentColor, setAccentColor] = useState('amber');

  // Sync local state with theme context
  useEffect(() => {
    setTheme(currentTheme === 'dark' ? 'dark' : 'light');
  }, [currentTheme]);

  // Handle theme change
  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);

    // For now, we only support light/dark (not system)
    // If user selects system, default to light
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
    { id: 'light', label: 'Light', icon: Sun, description: 'Clean and bright interface' },
    { id: 'dark', label: 'Dark', icon: Moon, description: 'Easy on the eyes' },
    { id: 'system', label: 'System', icon: Monitor, description: 'Follow system preference' },
  ];

  const colors = [
    { id: 'amber', label: 'Amber', color: 'bg-amber-500' },
    { id: 'blue', label: 'Blue', color: 'bg-blue-500' },
    { id: 'emerald', label: 'Emerald', color: 'bg-emerald-500' },
    { id: 'purple', label: 'Purple', color: 'bg-purple-500' },
    { id: 'rose', label: 'Rose', color: 'bg-rose-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Palette className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Appearance</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400">Customize how Artitec looks for you</p>
        </div>

        {/* Theme Selection */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {themes.map((themeOption) => {
              const Icon = themeOption.icon;
              const isSelected = theme === themeOption.id;

              return (
                <button
                  key={themeOption.id}
                  onClick={() => handleThemeChange(themeOption.id as 'light' | 'dark' | 'system')}
                  className={`relative p-4 rounded-lg border-2 transition-all text-left ${
                    isSelected
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950 dark:border-amber-600'
                      : 'border-gray-200 hover:border-gray-300 bg-white dark:bg-gray-800 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Icon size={24} className={isSelected ? 'text-amber-600 dark:text-amber-400' : 'text-gray-600 dark:text-gray-400'} />
                    {isSelected && (
                      <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{themeOption.label}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{themeOption.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Color */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Accent Color</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Choose your preferred accent color</p>

          <div className="flex gap-3">
            {colors.map((color) => {
              const isSelected = accentColor === color.id;

              return (
                <button
                  key={color.id}
                  onClick={() => setAccentColor(color.id)}
                  className="relative group"
                  title={color.label}
                >
                  <div
                    className={`w-12 h-12 rounded-full ${color.color} transition-transform group-hover:scale-110 ${
                      isSelected ? 'ring-4 ring-offset-2 ring-gray-300' : ''
                    }`}
                  />
                  {isSelected && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Check size={20} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-lg transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
