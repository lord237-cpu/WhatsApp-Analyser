import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Définition des thèmes disponibles
export const themes = {
  light: {
    name: 'Clair',
    primary: '#25D366',
    secondary: '#128C7E',
    accent: '#075E54',
    background: 'from-gray-50 to-white',
    surface: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-gray-200',
    card: 'bg-white border-gray-100',
    button: 'bg-green-500 hover:bg-green-600 text-white',
    input: 'bg-white border-gray-300 focus:border-green-500',
    icon: 'text-gray-600'
  },
  dark: {
    name: 'Sombre',
    primary: '#25D366',
    secondary: '#128C7E',
    accent: '#075E54',
    background: 'from-gray-900 to-gray-800',
    surface: 'bg-gray-800',
    text: 'text-gray-100',
    textSecondary: 'text-gray-300',
    border: 'border-gray-700',
    card: 'bg-gray-800 border-gray-700',
    button: 'bg-green-500 hover:bg-green-600 text-white',
    input: 'bg-gray-700 border-gray-600 focus:border-green-500 text-white',
    icon: 'text-gray-300'
  },
  blue: {
    name: 'Bleu Ocean',
    primary: '#3B82F6',
    secondary: '#1D4ED8',
    accent: '#1E40AF',
    background: 'from-blue-50 to-indigo-50',
    surface: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-blue-200',
    card: 'bg-white border-blue-100',
    button: 'bg-blue-500 hover:bg-blue-600 text-white',
    input: 'bg-white border-blue-300 focus:border-blue-500',
    icon: 'text-blue-600'
  },
  purple: {
    name: 'Violet Mystique',
    primary: '#8B5CF6',
    secondary: '#7C3AED',
    accent: '#6D28D9',
    background: 'from-purple-50 to-pink-50',
    surface: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-purple-200',
    card: 'bg-white border-purple-100',
    button: 'bg-purple-500 hover:bg-purple-600 text-white',
    input: 'bg-white border-purple-300 focus:border-purple-500',
    icon: 'text-purple-600'
  },
  orange: {
    name: 'Orange Sunset',
    primary: '#F97316',
    secondary: '#EA580C',
    accent: '#C2410C',
    background: 'from-orange-50 to-red-50',
    surface: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-orange-200',
    card: 'bg-white border-orange-100',
    button: 'bg-orange-500 hover:bg-orange-600 text-white',
    input: 'bg-white border-orange-300 focus:border-orange-500',
    icon: 'text-orange-600'
  },
  green: {
    name: 'Vert Nature',
    primary: '#22C55E',
    secondary: '#16A34A',
    accent: '#15803D',
    background: 'from-green-50 to-emerald-50',
    surface: 'bg-white',
    text: 'text-gray-800',
    textSecondary: 'text-gray-600',
    border: 'border-green-200',
    card: 'bg-white border-green-100',
    button: 'bg-green-500 hover:bg-green-600 text-white',
    input: 'bg-white border-green-300 focus:border-green-500',
    icon: 'text-green-600'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Charger le thème depuis localStorage au démarrage
  useEffect(() => {
    const savedTheme = localStorage.getItem('whatsapp-analyser-theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Détecter la préférence système
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        setCurrentTheme('dark');
        setIsDarkMode(true);
      }
    }
  }, []);

  // Appliquer le thème au document
  useEffect(() => {
    const root = document.documentElement;
    const theme = themes[currentTheme];
    
    // Appliquer les variables CSS personnalisées
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-secondary', theme.secondary);
    root.style.setProperty('--color-accent', theme.accent);
    
    // Appliquer la classe dark si nécessaire
    if (currentTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Sauvegarder dans localStorage
    localStorage.setItem('whatsapp-analyser-theme', currentTheme);
  }, [currentTheme]);

  const changeTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      setIsDarkMode(themeName === 'dark');
    }
  };

  const toggleDarkMode = () => {
    const newTheme = isDarkMode ? 'light' : 'dark';
    changeTheme(newTheme);
  };

  const getThemeColors = () => {
    return themes[currentTheme];
  };

  const getChartColors = () => {
    const theme = themes[currentTheme];
    return {
      primary: theme.primary,
      secondary: theme.secondary,
      accent: theme.accent,
      background: currentTheme === 'dark' ? '#374151' : '#F9FAFB',
      text: currentTheme === 'dark' ? '#F3F4F6' : '#374151',
      grid: currentTheme === 'dark' ? '#4B5563' : '#E5E7EB'
    };
  };

  const value = {
    currentTheme,
    isDarkMode,
    themes,
    changeTheme,
    toggleDarkMode,
    getThemeColors,
    getChartColors,
    theme: themes[currentTheme]
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
