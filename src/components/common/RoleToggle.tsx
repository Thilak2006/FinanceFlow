import React from "react";
import { useApp } from "../../context/AppContext";
import { Role } from "../../types";

const RoleToggle: React.FC = () => {
  const { state, setRole } = useApp();

  return (
    <div className="flex items-center gap-2">
      <div className="relative flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1">
        <button
          onClick={() => setRole("viewer")}
          className={`relative z-10 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
            state.role === "viewer"
              ? "text-primary-700 dark:text-primary-300"
              : "text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
          }`}
        >
          👁️ Viewer
        </button>
        <button
          onClick={() => setRole("admin")}
          className={`relative z-10 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
            state.role === "admin"
              ? "text-primary-700 dark:text-primary-300"
              : "text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
          }`}
        >
          🔑 Admin
        </button>
        <div
          className={`absolute top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] bg-white dark:bg-surface-700 rounded-lg shadow-sm transition-transform duration-300 ${
            state.role === "admin" ? "translate-x-[calc(100%+4px)]" : "translate-x-0"
          }`}
        />
      </div>
    </div>
  );
};

export default RoleToggle;