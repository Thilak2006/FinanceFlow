import React from "react";
import { useApp } from "../../context/AppContext";
import { ViewMode } from "../../types";

interface NavItem {
  id: ViewMode;
  label: string;
  icon: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "📊" },
  { id: "transactions", label: "Transactions", icon: "💳" },
  { id: "insights", label: "Insights", icon: "💡" },
];

const Sidebar: React.FC = () => {
  const { state, setView, dispatch } = useApp();

  return (
    <>
      {/* Overlay for mobile */}
      {state.sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => dispatch({ type: "SET_SIDEBAR", payload: false })}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-surface-900 border-r border-surface-200 dark:border-surface-800 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          state.sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b border-surface-100 dark:border-surface-800">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-md">
              F
            </div>
            <div>
              <h1 className="text-lg font-bold text-surface-900 dark:text-surface-100">
                FinanceFlow
              </h1>
              <p className="text-xs text-surface-400 dark:text-surface-500">
                Financial Dashboard
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            <p className="px-4 mb-3 text-xs font-semibold text-surface-400 dark:text-surface-500 uppercase tracking-wider">
              Menu
            </p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  dispatch({ type: "SET_SIDEBAR", payload: false });
                }}
                className={`w-full ${
                  state.currentView === item.id ? "nav-item-active" : "nav-item"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
                {state.currentView === item.id && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500" />
                )}
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-4 py-4 border-t border-surface-100 dark:border-surface-800">
            <div className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                  {state.role === "admin" ? "A" : "V"}
                </div>
                <div>
                  <p className="text-sm font-semibold text-surface-900 dark:text-surface-100">
                    {state.role === "admin" ? "Admin User" : "Viewer User"}
                  </p>
                  <p className="text-xs text-surface-400 capitalize">{state.role} role</p>
                </div>
              </div>
              <div className={`text-xs px-2 py-1 rounded-md text-center font-medium ${
                state.role === "admin"
                  ? "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400"
                  : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400"
              }`}>
                {state.role === "admin" ? "Full Access" : "View Only"}
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;