import React, { createContext, useContext, useReducer, useCallback } from "react";
import { AppState, Transaction, FilterState, Role, ViewMode, Category, TransactionType } from "../types";
import { INITIAL_TRANSACTIONS } from "../data/mockData";
import { DEFAULT_FILTERS } from "../utils/filters";
import { useLocalStorage } from "../hooks/useLocalStorage";

// Action Types
type AppAction =
  | { type: "SET_TRANSACTIONS"; payload: Transaction[] }
  | { type: "ADD_TRANSACTION"; payload: Transaction }
  | { type: "UPDATE_TRANSACTION"; payload: Transaction }
  | { type: "DELETE_TRANSACTION"; payload: string }
  | { type: "SET_FILTERS"; payload: Partial<FilterState> }
  | { type: "RESET_FILTERS" }
  | { type: "SET_ROLE"; payload: Role }
  | { type: "SET_VIEW"; payload: ViewMode }
  | { type: "TOGGLE_SIDEBAR" }
  | { type: "SET_SIDEBAR"; payload: boolean }
  | { type: "SET_EDITING"; payload: Transaction | null }
  | { type: "SET_MODAL"; payload: boolean };

// Context Type
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  // Convenience methods
  addTransaction: (transaction: Omit<Transaction, "id">) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  setRole: (role: Role) => void;
  setView: (view: ViewMode) => void;
  openModal: (transaction?: Transaction) => void;
  closeModal: () => void;
  isAdmin: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Reducer
const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case "SET_FILTERS":
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };
    case "RESET_FILTERS":
      return { ...state, filters: DEFAULT_FILTERS };
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "SET_VIEW":
      return { ...state, currentView: action.payload };
    case "TOGGLE_SIDEBAR":
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case "SET_SIDEBAR":
      return { ...state, sidebarOpen: action.payload };
    case "SET_EDITING":
      return { ...state, editingTransaction: action.payload };
    case "SET_MODAL":
      return { ...state, isModalOpen: action.payload };
    default:
      return state;
  }
};

// Initial state
const initialState: AppState = {
  transactions: INITIAL_TRANSACTIONS,
  filters: DEFAULT_FILTERS,
  role: "admin",
  currentView: "dashboard",
  sidebarOpen: true,
  editingTransaction: null,
  isModalOpen: false,
};

// Provider
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedTransactions, setSavedTransactions] = useLocalStorage<Transaction[]>(
    "finance-transactions",
    INITIAL_TRANSACTIONS
  );
  const [savedRole, setSavedRole] = useLocalStorage<Role>("finance-role", "admin");

  const [state, dispatch] = useReducer(appReducer, {
    ...initialState,
    transactions: savedTransactions,
    role: savedRole,
  });

  // Sync with localStorage
  React.useEffect(() => {
    setSavedTransactions(state.transactions);
  }, [state.transactions, setSavedTransactions]);

  React.useEffect(() => {
    setSavedRole(state.role);
  }, [state.role, setSavedRole]);

  const addTransaction = useCallback(
    (transaction: Omit<Transaction, "id">) => {
      const newTransaction: Transaction = {
        ...transaction,
        id: `t${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      };
      dispatch({ type: "ADD_TRANSACTION", payload: newTransaction });
    },
    []
  );

  const updateTransaction = useCallback((transaction: Transaction) => {
    dispatch({ type: "UPDATE_TRANSACTION", payload: transaction });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  }, []);

  const setFilters = useCallback((filters: Partial<FilterState>) => {
    dispatch({ type: "SET_FILTERS", payload: filters });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: "RESET_FILTERS" });
  }, []);

  const setRole = useCallback((role: Role) => {
    dispatch({ type: "SET_ROLE", payload: role });
  }, []);

  const setView = useCallback((view: ViewMode) => {
    dispatch({ type: "SET_VIEW", payload: view });
  }, []);

  const openModal = useCallback((transaction?: Transaction) => {
    dispatch({ type: "SET_EDITING", payload: transaction || null });
    dispatch({ type: "SET_MODAL", payload: true });
  }, []);

  const closeModal = useCallback(() => {
    dispatch({ type: "SET_EDITING", payload: null });
    dispatch({ type: "SET_MODAL", payload: false });
  }, []);

  const value: AppContextType = {
    state,
    dispatch,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setFilters,
    resetFilters,
    setRole,
    setView,
    openModal,
    closeModal,
    isAdmin: state.role === "admin",
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};