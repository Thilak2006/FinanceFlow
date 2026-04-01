import React from "react";
import { Transaction } from "../../types";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { useApp } from "../../context/AppContext";

interface TransactionRowProps {
  transaction: Transaction;
}

const TransactionRow: React.FC<TransactionRowProps> = ({ transaction }) => {
  const { isAdmin, openModal, deleteTransaction } = useApp();
  const category = CATEGORIES[transaction.category];

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-all duration-200 group">
      {/* Icon */}
      <div
        className={`w-11 h-11 rounded-xl ${category.bgColor} ${category.darkBgColor} flex items-center justify-center text-lg flex-shrink-0`}
      >
        {category.icon}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 truncate">
          {transaction.description}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-surface-400 dark:text-surface-500">
            {formatDate(transaction.date)}
          </span>
          <span className="text-xs text-surface-300 dark:text-surface-600">•</span>
          <span className="text-xs text-surface-400 dark:text-surface-500">
            {category.name}
          </span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p
          className={`text-sm font-bold ${
            transaction.type === "income"
              ? "text-accent-600 dark:text-accent-400"
              : "text-danger-600 dark:text-danger-400"
          }`}
        >
          {transaction.type === "income" ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </p>
        <span className={transaction.type === "income" ? "badge-income" : "badge-expense"}>
          {transaction.type}
        </span>
      </div>

      {/* Admin Actions */}
      {isAdmin && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
          <button
            onClick={() => openModal(transaction)}
            className="p-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 text-primary-600 dark:text-primary-400 transition-colors text-sm"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this transaction?")) {
                deleteTransaction(transaction.id);
              }
            }}
            className="p-2 rounded-lg hover:bg-danger-50 dark:hover:bg-danger-900/20 text-danger-600 dark:text-danger-400 transition-colors text-sm"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionRow;