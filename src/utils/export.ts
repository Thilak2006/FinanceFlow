import { Transaction } from "../types";
import { CATEGORIES } from "../data/mockData";
import { formatCurrency, formatDate } from "./formatters";

export const exportToCSV = (transactions: Transaction[]): void => {
  const headers = ["Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [
    formatDate(t.date),
    `"${t.description}"`,
    CATEGORIES[t.category].name,
    t.type.charAt(0).toUpperCase() + t.type.slice(1),
    t.type === "income" ? formatCurrency(t.amount) : `-${formatCurrency(t.amount)}`,
  ]);

  const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

  downloadFile(csvContent, "transactions.csv", "text/csv");
};

export const exportToJSON = (transactions: Transaction[]): void => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  downloadFile(jsonContent, "transactions.json", "application/json");
};

const downloadFile = (content: string, filename: string, mimeType: string): void => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};