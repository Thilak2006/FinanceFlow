import React from "react";
import { useApp } from "../../context/AppContext";
import { useTransactionStats } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/formatters";

const SummaryCards: React.FC = () => {
  const { state } = useApp();
  const stats = useTransactionStats(state.transactions);

  const cards = [
    {
      title: "Total Balance",
      value: formatCurrency(stats.totalBalance),
      subtitle: `${stats.transactionCount} transactions`,
      icon: "💰",
      gradient: "gradient-primary",
      change: null,
    },
    {
      title: "Total Income",
      value: formatCurrency(stats.totalIncome),
      subtitle: `${stats.incomeCount} deposits`,
      icon: "📈",
      gradient: "gradient-success",
      change: "+12.5%",
    },
    {
      title: "Total Expenses",
      value: formatCurrency(stats.totalExpenses),
      subtitle: `${stats.expenseCount} payments`,
      icon: "📉",
      gradient: "gradient-danger",
      change: "-3.2%",
    },
    {
      title: "Savings Rate",
      value: `${stats.savingsRate.toFixed(1)}%`,
      subtitle: "of total income",
      icon: "🎯",
      gradient: "gradient-purple",
      change: stats.savingsRate >= 20 ? "On track" : "Below target",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className={`glass-card-hover p-5 lg:p-6 animate-slide-up animate-stagger-${index + 1}`}
          style={{ animationFillMode: "both" }}
        >
          <div className="flex items-start justify-between mb-4">
            <div
              className={`w-12 h-12 rounded-xl ${card.gradient} flex items-center justify-center text-xl shadow-md`}
            >
              {card.icon}
            </div>
            {card.change && (
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                  card.change.startsWith("+") || card.change === "On track"
                    ? "bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400"
                    : card.change.startsWith("-")
                    ? "bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400"
                    : "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                }`}
              >
                {card.change}
              </span>
            )}
          </div>
          <p className="text-sm font-medium text-surface-500 dark:text-surface-400 mb-1">
            {card.title}
          </p>
          <p className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100 mb-1">
            {card.value}
          </p>
          <p className="text-xs text-surface-400 dark:text-surface-500">{card.subtitle}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;