import React, { useMemo } from "react";
import { useApp } from "../../context/AppContext";
import { filterTransactions } from "../../utils/filters";
import TransactionFilters from "./TransactionFilters";
import TransactionRow from "./TransactionRow";
import EmptyState from "../common/EmptyState";
import ExportButton from "../common/ExportButton";
import { formatCurrency } from "../../utils/formatters";

const TransactionList: React.FC = () => {
  const { state, isAdmin, openModal } = useApp();

  const filteredTransactions = useMemo(
    () => filterTransactions(state.transactions, state.filters),
    [state.transactions, state.filters]
  );

  const filteredIncome = filteredTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const filteredExpenses = filteredTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-50 dark:bg-accent-900/20">
            <span className="text-xs font-semibold text-accent-700 dark:text-accent-400">
              Income: {formatCurrency(filteredIncome)}
            </span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-danger-50 dark:bg-danger-900/20">
            <span className="text-xs font-semibold text-danger-700 dark:text-danger-400">
              Expenses: {formatCurrency(filteredExpenses)}
            </span>
          </div>
          <span className="text-sm text-surface-400">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton transactions={filteredTransactions} />
          {isAdmin && (
            <button onClick={() => openModal()} className="btn-primary text-sm flex items-center gap-2">
              <span>➕</span> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <TransactionFilters />

      {/* Transaction List */}
      <div className="glass-card divide-y divide-surface-100 dark:divide-surface-800 overflow-hidden">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} />
          ))
        ) : (
          <EmptyState
            icon="🔍"
            title="No transactions found"
            description="Try adjusting your filters or search terms to find what you're looking for."
            action={
              isAdmin
                ? { label: "Add Transaction", onClick: () => openModal() }
                : undefined
            }
          />
        )}
      </div>
    </div>
  );
};

export default TransactionList;