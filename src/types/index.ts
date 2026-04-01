export type TransactionType = "income" | "expense";

export type Category =
  | "salary"
  | "freelance"
  | "investments"
  | "rental"
  | "food"
  | "transport"
  | "entertainment"
  | "shopping"
  | "bills"
  | "healthcare"
  | "education"
  | "travel"
  | "other";

export type Role = "admin" | "viewer";

export type ViewMode = "dashboard" | "transactions" | "insights";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export interface FilterState {
  search: string;
  type: TransactionType | "all";
  category: Category | "all";
  dateFrom: string;
  dateTo: string;
  sortBy: "date" | "amount" | "category";
  sortOrder: "asc" | "desc";
}

export interface AppState {
  transactions: Transaction[];
  filters: FilterState;
  role: Role;
  currentView: ViewMode;
  sidebarOpen: boolean;
  editingTransaction: Transaction | null;
  isModalOpen: boolean;
}

export interface CategoryInfo {
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  balance: number;
}

export interface CategorySpending {
  category: Category;
  amount: number;
  percentage: number;
  count: number;
}

export interface Insight {
  id: string;
  title: string;
  description: string;
  value: string;
  change?: number;
  type: "positive" | "negative" | "neutral" | "warning";
  icon: string;
}