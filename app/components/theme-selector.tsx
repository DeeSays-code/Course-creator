'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const themes = [
  {
    id: 'visionary',
    name: 'Visionary Mentor',
    description: 'Inspiring clarity',
    colors: ['#a855f7', '#c084fc', '#d8b4fe'],
  },
  {
    id: 'catalyst',
    name: 'Catalyst Flow',
    description: 'Creative momentum',
    colors: ['#f97316', '#fb923c', '#fdba74'],
  },
  {
    id: 'sage',
    name: 'Wisdom Sage',
    description: 'Trusted guidance',
    colors: ['#14b8a6', '#2dd4bf', '#5eead4'],
  },
  {
    id: 'ignite',
    name: 'Empowerment Ignite',
    description: 'Bold transformation',
    colors: ['#d946ef', '#e879f9', '#f0abfc'],
  },
];

export default function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('visionary');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'visionary';
    setCurrentTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const applyTheme = (themeId: string) => {
    const root = document.documentElement;
    if (themeId === 'visionary') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeId);
    }
  };

  const handleThemeChange = (themeId: string) => {
    setCurrentTheme(themeId);
    applyTheme(themeId);
    localStorage.setItem('theme', themeId);
    setIsOpen(false);
  };

  const currentThemeData = themes.find((t) => t.id === currentTheme) || themes[0];

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Theme selector button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 transition-all shadow-lg flex items-center justify-center group"
      >
        {/* Color preview circles */}
        <div className="flex gap-1">
          {currentThemeData.colors.slice(0, 3).map((color, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-black/90 backdrop-blur-xl border border-white/10 whitespace-nowrap pointer-events-none"
        >
          <p className="text-xs text-white font-medium">{currentThemeData.name}</p>
        </motion.div>
      </motion.button>

      {/* Theme options panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-20 right-0 w-72 rounded-2xl bg-black/90 backdrop-blur-xl border border-white/20 p-4 shadow-2xl"
        >
          <div className="mb-3">
            <h3 className="text-sm font-bold text-white mb-1">Theme</h3>
            <p className="text-xs text-white/50">Choose your coaching aesthetic</p>
          </div>

          <div className="space-y-2">
            {themes.map((theme) => (
              <motion.button
                key={theme.id}
                onClick={() => handleThemeChange(theme.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-3 rounded-xl border transition-all text-left ${
                  currentTheme === theme.id
                    ? 'bg-white/10 border-white/30'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-white">{theme.name}</p>
                    <p className="text-xs text-white/50">{theme.description}</p>
                  </div>
                  {currentTheme === theme.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                </div>

                {/* Color preview */}
                <div className="flex gap-1">
                  {theme.colors.map((color, i) => (
                    <div
                      key={i}
                      className="flex-1 h-2 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
