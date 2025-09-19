import React from 'react';
import { MessageSquare, Github, Heart } from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { theme } = useTheme();
  
  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-100 dark:border-gray-700 transition-colors duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-whatsapp-green p-2 rounded-lg">
              <MessageSquare size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">WhatsApp Analyser</h1>
              <p className="text-sm text-gray-600 dark:text-gray-300">Vos stats de conversation</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeSelector />
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 transition-colors"
            >
              <Github size={18} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            
            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-300">
              <span className="text-sm hidden sm:inline">Fait avec</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span className="text-sm hidden sm:inline">pour la communauté</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

