import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const themes = {
  neonDark: 'dark-neon',
  glassmorphism: 'glassmorphism',
  futuristic: 'futuristic-gradient',
  appleMinimal: 'apple-minimal',
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || themes.futuristic;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    // Remove all theme classes
    Object.values(themes).forEach(t => root.classList.remove(t));
    // Add current theme class
    root.classList.add(theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
