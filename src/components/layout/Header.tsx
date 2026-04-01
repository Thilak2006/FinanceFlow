import React from "react";
import { useApp } from "../../context/AppContext";
import ThemeToggle from "../common/ThemeToggle";
import RoleToggle from "../common/RoleToggle";

const Header: React.FC = () => {
  const { state, dispatch } = useApp();

  const viewTitles: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: "Dashboard", subtitle: "Overview of your financial activity" },
    transactions: { title: "Transactions", subtitle: "Manage and track all transactions" },
    insights: { title: "Insights", subtitle: "Understand your spending patterns" },
  };

  const current = viewTitles[state.currentView] || viewTitles.dashboard;

  return (
    <header className="sticky top-0 z-30 glass border-b border-surface-200/60 dark:border-surface-700/60">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <div className="flex items-center gap-4">
          {/* Mobile menu toggle */}
          <button
            onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
            aria-label="Toggle sidebar"
          >
            <svg className="w-5 h-5 text-surface-600 dark:text-surface-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div>
            <h2 className="text-xl font-bold text-surface-900 dark:text-surface-100">
              {current.title}
            </h2>
            <p className="text-sm text-surface-500 dark:text-surface-400 hidden sm:block">
              {current.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <RoleToggle />
          <div className="hidden sm:block h-6 w-px bg-surface-200 dark:bg-surface-700" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;