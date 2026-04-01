import { useMemo } from "react";
import { Transaction, MonthlyData, CategorySpending, Category } from "../types";
import { CATEGORIES } from "../data/mockData";
import { parseISO, getMonth, getYear } from "date-fns";
import { getMonthName } from "../utils/formatters";

export const useTransactionStats = (transactions: Transaction[]) => {
  return useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const totalBalance = totalIncome - totalExpenses;

    const transactionCount = transactions.length;
    const incomeCount = transactions.filter((t) => t.type === "income").length;
    const expenseCount = transactions.filter((t) => t.type === "expense").length;

    return {
      totalIncome,
      totalExpenses,
      totalBalance,
      transactionCount,
      incomeCount,
      expenseCount,
      savingsRate: totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0,
    };
  }, [transactions]);
};

export const useMonthlyData = (transactions: Transaction[]): MonthlyData[] => {
  return useMemo(() => {
    const monthlyMap = new Map<string, { income: number; expenses: number }>();

    transactions.forEach((t) => {
      const date = parseISO(t.date);
      const key = `${getYear(date)}-${String(getMonth(date)).padStart(2, "0")}`;

      if (!monthlyMap.has(key)) {
        monthlyMap.set(key, { income: 0, expenses: 0 });
      }

      const data = monthlyMap.get(key)!;
      if (t.type === "income") {
        data.income += t.amount;
      } else {
        data.expenses += t.amount;
      }
    });

    return Array.from(monthlyMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, data]) => {
        const [year, month] = key.split("-");
        return {
          month: `${getMonthName(parseInt(month))} ${year}`,
          income: Math.round(data.income * 100) / 100,
          expenses: Math.round(data.expenses * 100) / 100,
          balance: Math.round((data.income - data.expenses) * 100) / 100,
        };
      });
  }, [transactions]);
};

export const useCategorySpending = (transactions: Transaction[]): CategorySpending[] => {
  return useMemo(() => {
    const expenseTransactions = transactions.filter((t) => t.type === "expense");
    const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);

    const categoryMap = new Map<Category, { amount: number; count: number }>();

    expenseTransactions.forEach((t) => {
      if (!categoryMap.has(t.category)) {
        categoryMap.set(t.category, { amount: 0, count: 0 });
      }
      const data = categoryMap.get(t.category)!;
      data.amount += t.amount;
      data.count += 1;
    });

    return Array.from(categoryMap.entries())
      .map(([category, data]) => ({
        category,
        amount: Math.round(data.amount * 100) / 100,
        percentage: totalExpenses > 0 ? Math.round((data.amount / totalExpenses) * 1000) / 10 : 0,
        count: data.count,
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);
};