import React from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency, formatShortDate } from "../../utils/formatters";

const RecentTransactions: React.FC = () => {
  const { state, setView } = useApp();

  const recentTransactions = [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="glass-card p-5 lg:p-6 animate-slide-up" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100">
            Recent Transactions
          </h3>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            Latest 5 transactions
          </p>
        </div>
        <button
          onClick={() => setView("transactions")}
          className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
        >
          View All →
        </button>
      </div>

      <div className="space-y-3">
        {recentTransactions.length > 0 ? (
          recentTransactions.map((transaction) => {
            const category = CATEGORIES[transaction.category];
            return (
              <div
                key={transaction.id}
                className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${category.bgColor} ${category.darkBgColor} flex items-center justify-center text-lg flex-shrink-0`}
                >
                  {category.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 truncate">
                    {transaction.description}
                  </p>
                  <p className="text-xs text-surface-400 dark:text-surface-500">
                    {category.name} • {formatShortDate(transaction.date)}
                  </p>
                </div>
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
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-surface-400">
            <p className="text-3xl mb-2">📭</p>
            <p className="text-sm">No transactions yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;