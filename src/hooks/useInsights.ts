import { useMemo } from "react";
import { Transaction, Insight } from "../types";
import { useTransactionStats, useMonthlyData, useCategorySpending } from "./useTransactions";
import { CATEGORIES } from "../data/mockData";
import { formatCurrency, formatPercentage } from "../utils/formatters";

export const useInsights = (transactions: Transaction[]): Insight[] => {
  const stats = useTransactionStats(transactions);
  const monthlyData = useMonthlyData(transactions);
  const categorySpending = useCategorySpending(transactions);

  return useMemo(() => {
    const insights: Insight[] = [];

    // Highest spending category
    if (categorySpending.length > 0) {
      const top = categorySpending[0];
      const catInfo = CATEGORIES[top.category];
      insights.push({
        id: "highest-spending",
        title: "Highest Spending Category",
        description: `${catInfo.name} accounts for ${top.percentage}% of your total expenses with ${top.count} transactions.`,
        value: formatCurrency(top.amount),
        type: "warning",
        icon: catInfo.icon,
      });
    }

    // Monthly comparison
    if (monthlyData.length >= 2) {
      const current = monthlyData[monthlyData.length - 1];
      const previous = monthlyData[monthlyData.length - 2];
      const expenseChange = previous.expenses > 0
        ? ((current.expenses - previous.expenses) / previous.expenses) * 100
        : 0;

      insights.push({
        id: "monthly-comparison",
        title: "Monthly Expense Trend",
        description: `Your expenses ${expenseChange > 0 ? "increased" : "decreased"} by ${Math.abs(expenseChange).toFixed(1)}% compared to last month.`,
        value: formatCurrency(current.expenses),
        change: expenseChange,
        type: expenseChange > 10 ? "negative" : expenseChange < -5 ? "positive" : "neutral",
        icon: "📊",
      });
    }

    // Savings rate
    insights.push({
      id: "savings-rate",
      title: "Savings Rate",
      description: `You're saving ${stats.savingsRate.toFixed(1)}% of your income. ${stats.savingsRate >= 20 ? "Great job!" : "Try to aim for at least 20%."}`,
      value: `${stats.savingsRate.toFixed(1)}%`,
      type: stats.savingsRate >= 20 ? "positive" : stats.savingsRate >= 10 ? "neutral" : "negative",
      icon: "💰",
    });

    // Average transaction
    if (stats.transactionCount > 0) {
      const avgExpense = stats.totalExpenses / stats.expenseCount;
      insights.push({
        id: "avg-transaction",
        title: "Average Expense",
        description: `Your average expense transaction is ${formatCurrency(avgExpense)} across ${stats.expenseCount} transactions.`,
        value: formatCurrency(avgExpense),
        type: "neutral",
        icon: "🧮",
      });
    }

    // Income sources diversity
    const incomeSources = new Set(
      transactions.filter((t) => t.type === "income").map((t) => t.category)
    );
    insights.push({
      id: "income-diversity",
      title: "Income Diversity",
      description: `You have ${incomeSources.size} different income source${incomeSources.size !== 1 ? "s" : ""}. ${incomeSources.size >= 3 ? "Well diversified!" : "Consider diversifying your income streams."}`,
      value: `${incomeSources.size} sources`,
      type: incomeSources.size >= 3 ? "positive" : "neutral",
      icon: "🌐",
    });

    // Top spending month
    if (monthlyData.length > 0) {
      const topMonth = [...monthlyData].sort((a, b) => b.expenses - a.expenses)[0];
      insights.push({
        id: "top-spending-month",
        title: "Highest Spending Month",
        description: `${topMonth.month} was your most expensive month with ${formatCurrency(topMonth.expenses)} in expenses.`,
        value: formatCurrency(topMonth.expenses),
        type: "warning",
        icon: "📅",
      });
    }

    // Lowest category usage
    if (categorySpending.length > 0) {
      const lowest = categorySpending[categorySpending.length - 1];
      const catInfo = CATEGORIES[lowest.category];
      insights.push({
        id: "lowest-spending",
        title: "Lowest Spending Category",
        description: `${catInfo.name} is your least expensive category with only ${lowest.count} transaction(s).`,
        value: formatCurrency(lowest.amount),
        type: "positive",
        icon: catInfo.icon,
      });
    }

    // Income vs Expenses ratio
    if (stats.totalIncome > 0) {
      const ratio = stats.totalExpenses / stats.totalIncome;
      insights.push({
        id: "income-expense-ratio",
        title: "Expense to Income Ratio",
        description: `For every dollar earned, you spend $${ratio.toFixed(2)}. ${ratio < 0.7 ? "Excellent financial discipline!" : ratio < 0.9 ? "Room for improvement." : "Consider reducing expenses."}`,
        value: `${(ratio * 100).toFixed(0)}%`,
        type: ratio < 0.7 ? "positive" : ratio < 0.9 ? "neutral" : "negative",
        icon: "⚖️",
      });
    }

    return insights;
  }, [transactions, stats, monthlyData, categorySpending]);
};