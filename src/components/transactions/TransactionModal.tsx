import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { Category, TransactionType, Transaction } from "../../types";
import { CATEGORIES } from "../../data/mockData";

const TransactionModal: React.FC = () => {
  const { state, closeModal, addTransaction, updateTransaction } = useApp();
  const { isModalOpen, editingTransaction } = state;

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    description: "",
    amount: "",
    category: "food" as Category,
    type: "expense" as TransactionType,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        date: editingTransaction.date,
        description: editingTransaction.description,
        amount: editingTransaction.amount.toString(),
        category: editingTransaction.category,
        type: editingTransaction.type,
      });
    } else {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        description: "",
        amount: "",
        category: "food",
        type: "expense",
      });
    }
    setErrors({});
  }, [editingTransaction, isModalOpen]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.amount || parseFloat(formData.amount) <= 0)
      newErrors.amount = "Amount must be greater than 0";
    if (!formData.date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const transactionData = {
      date: formData.date,
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      type: formData.type,
    };

    if (editingTransaction) {
      updateTransaction({ ...transactionData, id: editingTransaction.id });
    } else {
      addTransaction(transactionData);
    }
    closeModal();
  };

  if (!isModalOpen) return null;

  const incomeCategories: Category[] = ["salary", "freelance", "investments", "rental", "other"];
  const expenseCategories: Category[] = [
    "food", "transport", "entertainment", "shopping", "bills",
    "healthcare", "education", "travel", "other",
  ];
  const filteredCategories = formData.type === "income" ? incomeCategories : expenseCategories;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
      <div className="relative w-full max-w-lg bg-white dark:bg-surface-900 rounded-2xl shadow-xl border border-surface-200 dark:border-surface-700 animate-scale-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-100 dark:border-surface-800">
          <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100">
            {editingTransaction ? "Edit Transaction" : "Add Transaction"}
          </h3>
          <button
            onClick={closeModal}
            className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors text-surface-500"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type Toggle */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Transaction Type
            </label>
            <div className="flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1">
              {(["expense", "income"] as TransactionType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      type,
                      category: type === "income" ? "salary" : "food",
                    }));
                  }}
                  className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    formData.type === type
                      ? type === "income"
                        ? "bg-accent-500 text-white shadow-sm"
                        : "bg-danger-500 text-white shadow-sm"
                      : "text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
                  }`}
                >
                  {type === "income" ? "📈 Income" : "📉 Expense"}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Description
            </label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="e.g., Grocery shopping"
              className={`input-base ${errors.description ? "border-danger-500 focus:ring-danger-500/40" : ""}`}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-danger-500">{errors.description}</p>
            )}
          </div>

          {/* Amount and Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                Amount ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                placeholder="0.00"
                className={`input-base ${errors.amount ? "border-danger-500 focus:ring-danger-500/40" : ""}`}
              />
              {errors.amount && <p className="mt-1 text-xs text-danger-500">{errors.amount}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                className={`input-base ${errors.date ? "border-danger-500 focus:ring-danger-500/40" : ""}`}
              />
              {errors.date && <p className="mt-1 text-xs text-danger-500">{errors.date}</p>}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Category
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {filteredCategories.map((cat) => {
                const info = CATEGORIES[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, category: cat }))}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200 text-center ${
                      formData.category === cat
                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                        : "border-surface-200 dark:border-surface-700 hover:border-surface-300 dark:hover:border-surface-600"
                    }`}
                  >
                    <span className="text-lg">{info.icon}</span>
                    <span className="text-xs font-medium text-surface-700 dark:text-surface-300 truncate w-full">
                      {info.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={closeModal} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              {editingTransaction ? "Update" : "Add"} Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;