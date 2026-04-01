import React, { useState, useRef, useEffect } from "react";
import { Transaction } from "../../types";
import { exportToCSV, exportToJSON } from "../../utils/export";

interface ExportButtonProps {
  transactions: Transaction[];
}

const ExportButton: React.FC<ExportButtonProps> = ({ transactions }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (transactions.length === 0) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary text-sm flex items-center gap-2"
      >
        <span>📥</span>
        Export
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-white dark:bg-surface-800 rounded-xl shadow-lg border border-surface-200 dark:border-surface-700 py-1 z-50 animate-scale-in">
          <button
            onClick={() => {
              exportToCSV(transactions);
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700 flex items-center gap-2 transition-colors"
          >
            <span>📄</span> Export CSV
          </button>
          <button
            onClick={() => {
              exportToJSON(transactions);
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 text-sm text-surface-700 dark:text-surface-300 hover:bg-surface-50 dark:hover:bg-surface-700 flex items-center gap-2 transition-colors"
          >
            <span>📋</span> Export JSON
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButton;