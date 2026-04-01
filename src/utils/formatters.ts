import { format, parseISO, isValid } from "date-fns";

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatCompactCurrency = (amount: number): string => {
  if (amount >= 1000000) {
    return `$${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(1)}K`;
  }
  return formatCurrency(amount);
};

export const formatDate = (dateStr: string): string => {
  const date = parseISO(dateStr);
  if (!isValid(date)) return dateStr;
  return format(date, "MMM dd, yyyy");
};

export const formatShortDate = (dateStr: string): string => {
  const date = parseISO(dateStr);
  if (!isValid(date)) return dateStr;
  return format(date, "MMM dd");
};

export const formatMonthYear = (dateStr: string): string => {
  const date = parseISO(dateStr);
  if (!isValid(date)) return dateStr;
  return format(date, "MMMM yyyy");
};

export const formatPercentage = (value: number): string => {
  return `${value >= 0 ? "+" : ""}${value.toFixed(1)}%`;
};

export const getMonthName = (monthIndex: number): string => {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return months[monthIndex] || "";
};