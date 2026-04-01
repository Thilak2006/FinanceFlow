import React from "react";
import { useApp } from "../../context/AppContext";
import { Category, TransactionType, FilterState } from "../../types";
import { CATEGORIES } from "../../data/mockData";

const TransactionFilters: React.FC = () => {
  const { state, setFilters, resetFilters } = useApp();
  const { filters } = state;

  const hasActiveFilters =
    filters.search ||
    filters.type !== "all" ||
    filters.category !== "all" ||
    filters.dateFrom ||
    filters.dateTo;

  return (
    <div className="glass-card p-5 lg:p-6 space-y-4 animate-slide-up">
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 text-sm">
          🔍
        </span>
        <input
          type="text"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="input-base pl-10"
        />
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Type Filter */}
        <select
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value as TransactionType | "all" })}
          className="input-base text-sm"
        >
          <option value="all">All Types</option>
          <option value="income">📈 Income</option>
          <option value="expense">📉 Expense</option>
        </select>

        {/* Category Filter */}
        <select
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value as Category | "all" })}
          className="input-base text-sm"
        >
          <option value="all">All Categories</option>
          {Object.entries(CATEGORIES).map(([key, info]) => (
            <option key={key} value={key}>
              {info.icon} {info.name}
            </option>
          ))}
        </select>

        {/* Sort By */}
        <select
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split("-") as [
              FilterState["sortBy"],
              FilterState["sortOrder"]
            ];
            setFilters({ sortBy, sortOrder });
          }}
          className="input-base text-sm"
        >
          <option value="date-desc">Date (Newest)</option>
          <option value="date-asc">Date (Oldest)</option>
          <option value="amount-desc">Amount (High to Low)</option>
          <option value="amount-asc">Amount (Low to High)</option>
          <option value="category-asc">Category (A-Z)</option>
          <option value="category-desc">Category (Z-A)</option>
        </select>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="btn-secondary text-sm flex items-center justify-center gap-2"
          >
            <span>✕</span> Clear Filters
          </button>
        )}
      </div>

      {/* Date Range */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <span className="text-sm font-medium text-surface-500 dark:text-surface-400 flex-shrink-0">
          Date Range:
        </span>
        <div className="flex items-center gap-2 flex-1">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => setFilters({ dateFrom: e.target.value })}
            className="input-base text-sm flex-1"
          />
          <span className="text-surface-400 text-sm">to</span>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => setFilters({ dateTo: e.target.value })}
            className="input-base text-sm flex-1"
          />
        </div>
      </div>
    </div>
  );
};

export default TransactionFilters;