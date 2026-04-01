import React from "react";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-surface-200 dark:bg-surface-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <div
        className={`absolute top-0.5 w-6 h-6 rounded-full bg-white dark:bg-surface-900 shadow-md transform transition-transform duration-300 flex items-center justify-center text-xs ${
          isDark ? "translate-x-7" : "translate-x-0.5"
        }`}
      >
        {isDark ? "🌙" : "☀️"}
      </div>
    </button>
  );
};

export default ThemeToggle;