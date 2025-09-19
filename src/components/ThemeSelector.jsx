import React, { useState } from 'react';
import { Palette, Sun, Moon, Check } from 'lucide-react';
import { useTheme, themes } from '../contexts/ThemeContext';

const ThemeSelector = () => {
  const { currentTheme, isDarkMode, changeTheme, toggleDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeColors = {
    light: '#25D366',
    dark: '#1F2937',
    blue: '#3B82F6',
    purple: '#8B5CF6',
    orange: '#F97316',
    green: '#22C55E'
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
        title="Changer de thème"
      >
        <Palette size={18} className="text-gray-600 dark:text-gray-300" />
        <span className="hidden sm:inline text-sm font-medium text-gray-700 dark:text-gray-300">
          Thème
        </span>
      </button>

      {isOpen && (
        <>
          {/* Overlay pour fermer */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu des thèmes */}
          <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-20 p-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">
              Choisir un thème
            </h3>
            
            {/* Toggle mode sombre */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700 mb-4">
              <div className="flex items-center gap-2">
                {isDarkMode ? (
                  <Moon size={18} className="text-gray-600 dark:text-gray-300" />
                ) : (
                  <Sun size={18} className="text-gray-600 dark:text-gray-300" />
                )}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Mode sombre
                </span>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`
                  relative w-12 h-6 rounded-full transition-colors duration-200
                  ${isDarkMode ? 'bg-blue-500' : 'bg-gray-300'}
                `}
              >
                <div
                  className={`
                    absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200
                    ${isDarkMode ? 'translate-x-7' : 'translate-x-1'}
                  `}
                />
              </button>
            </div>

            {/* Grille des thèmes */}
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(themes).map(([key, theme]) => (
                <button
                  key={key}
                  onClick={() => {
                    changeTheme(key);
                    setIsOpen(false);
                  }}
                  className={`
                    relative p-3 rounded-lg border-2 transition-all duration-200 hover:scale-105
                    ${currentTheme === key
                      ? 'border-current ring-2 ring-blue-500 ring-opacity-50'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                    }
                  `}
                  style={{ 
                    backgroundColor: key === 'dark' ? '#1F2937' : '#FFFFFF',
                    borderColor: currentTheme === key ? themeColors[key] : undefined
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: themeColors[key] }}
                    />
                    <span className={`text-xs font-medium ${
                      key === 'dark' ? 'text-white' : 'text-gray-700'
                    }`}>
                      {theme.name}
                    </span>
                  </div>
                  
                  {/* Aperçu des couleurs */}
                  <div className="flex gap-1">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.primary }}
                    />
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.secondary }}
                    />
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                  </div>

                  {/* Indicateur de sélection */}
                  {currentTheme === key && (
                    <div className="absolute top-1 right-1">
                      <Check size={14} style={{ color: themeColors[key] }} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
              <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                Le thème est sauvegardé automatiquement
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeSelector;
