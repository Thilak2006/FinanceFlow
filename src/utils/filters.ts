import { Transaction, FilterState } from "../types";

export const filterTransactions = (
  transactions: Transaction[],
  filters: FilterState
): Transaction[] => {
  let filtered = [...transactions];

  // Search filter
  if (filters.search.trim()) {
    const searchLower = filters.search.toLowerCase().trim();
    filtered = filtered.filter(
      (t) =>
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower) ||
        t.amount.toString().includes(searchLower)
    );
  }

  // Type filter
  if (filters.type !== "all") {
    filtered = filtered.filter((t) => t.type === filters.type);
  }

  // Category filter
  if (filters.category !== "all") {
    filtered = filtered.filter((t) => t.category === filters.category);
  }

  // Date range filter
  if (filters.dateFrom) {
    filtered = filtered.filter((t) => t.date >= filters.dateFrom);
  }
  if (filters.dateTo) {
    filtered = filtered.filter((t) => t.date <= filters.dateTo);
  }

  // Sorting
  filtered.sort((a, b) => {
    let comparison = 0;
    switch (filters.sortBy) {
      case "date":
        comparison = a.date.localeCompare(b.date);
        break;
      case "amount":
        comparison = a.amount - b.amount;
        break;
      case "category":
        comparison = a.category.localeCompare(b.category);
        break;
      default:
        comparison = a.date.localeCompare(b.date);
    }
    return filters.sortOrder === "desc" ? -comparison : comparison;
  });

  return filtered;
};

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  type: "all",
  category: "all",
  dateFrom: "",
  dateTo: "",
  sortBy: "date",
  sortOrder: "desc",
};