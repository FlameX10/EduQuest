import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme, isLight } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 p-3 rounded-full bg-surface shadow-elevated hover:shadow-soft transition-all duration-300 hover:scale-105 border border-border"
      aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
    >
      {isLight ? (
        <Moon 
          className="h-5 w-5 text-foreground transition-all duration-300" 
          strokeWidth={2}
        />
      ) : (
        <Sun 
          className="h-5 w-5 text-yellow-500 transition-all duration-300" 
          strokeWidth={2}
        />
      )}
    </button>
  );
};

export default ThemeToggle;