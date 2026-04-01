import { Transaction, Category, CategoryInfo } from "../types";

export const CATEGORIES: Record<Category, CategoryInfo> = {
  salary: {
    name: "Salary",
    icon: "💼",
    color: "#22c55e",
    bgColor: "bg-emerald-100",
    darkBgColor: "dark:bg-emerald-900/30",
  },
  freelance: {
    name: "Freelance",
    icon: "💻",
    color: "#3b82f6",
    bgColor: "bg-blue-100",
    darkBgColor: "dark:bg-blue-900/30",
  },
  investments: {
    name: "Investments",
    icon: "📈",
    color: "#8b5cf6",
    bgColor: "bg-violet-100",
    darkBgColor: "dark:bg-violet-900/30",
  },
  rental: {
    name: "Rental Income",
    icon: "🏠",
    color: "#06b6d4",
    bgColor: "bg-cyan-100",
    darkBgColor: "dark:bg-cyan-900/30",
  },
  food: {
    name: "Food & Dining",
    icon: "🍔",
    color: "#f97316",
    bgColor: "bg-orange-100",
    darkBgColor: "dark:bg-orange-900/30",
  },
  transport: {
    name: "Transport",
    icon: "🚗",
    color: "#eab308",
    bgColor: "bg-yellow-100",
    darkBgColor: "dark:bg-yellow-900/30",
  },
  entertainment: {
    name: "Entertainment",
    icon: "🎬",
    color: "#ec4899",
    bgColor: "bg-pink-100",
    darkBgColor: "dark:bg-pink-900/30",
  },
  shopping: {
    name: "Shopping",
    icon: "🛍️",
    color: "#f43f5e",
    bgColor: "bg-rose-100",
    darkBgColor: "dark:bg-rose-900/30",
  },
  bills: {
    name: "Bills & Utilities",
    icon: "📋",
    color: "#64748b",
    bgColor: "bg-slate-100",
    darkBgColor: "dark:bg-slate-900/30",
  },
  healthcare: {
    name: "Healthcare",
    icon: "🏥",
    color: "#14b8a6",
    bgColor: "bg-teal-100",
    darkBgColor: "dark:bg-teal-900/30",
  },
  education: {
    name: "Education",
    icon: "📚",
    color: "#6366f1",
    bgColor: "bg-indigo-100",
    darkBgColor: "dark:bg-indigo-900/30",
  },
  travel: {
    name: "Travel",
    icon: "✈️",
    color: "#0ea5e9",
    bgColor: "bg-sky-100",
    darkBgColor: "dark:bg-sky-900/30",
  },
  other: {
    name: "Other",
    icon: "📦",
    color: "#a855f7",
    bgColor: "bg-purple-100",
    darkBgColor: "dark:bg-purple-900/30",
  },
};

export const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [
    // January 2024
    { id: "t1", date: "2024-01-05", description: "Monthly Salary", amount: 5200, category: "salary", type: "income" },
    { id: "t2", date: "2024-01-07", description: "Grocery Shopping at Whole Foods", amount: 156.43, category: "food", type: "expense" },
    { id: "t3", date: "2024-01-10", description: "Netflix & Spotify Subscription", amount: 28.98, category: "entertainment", type: "expense" },
    { id: "t4", date: "2024-01-12", description: "Gas Station Fill Up", amount: 52.00, category: "transport", type: "expense" },
    { id: "t5", date: "2024-01-15", description: "Freelance Web Design Project", amount: 1500, category: "freelance", type: "income" },
    { id: "t6", date: "2024-01-18", description: "Electric Bill", amount: 89.50, category: "bills", type: "expense" },
    { id: "t7", date: "2024-01-20", description: "New Running Shoes", amount: 129.99, category: "shopping", type: "expense" },
    { id: "t8", date: "2024-01-22", description: "Doctor Visit Copay", amount: 45.00, category: "healthcare", type: "expense" },
    { id: "t9", date: "2024-01-25", description: "Online Course - React Advanced", amount: 79.99, category: "education", type: "expense" },
    { id: "t10", date: "2024-01-28", description: "Dividend Payment", amount: 234.50, category: "investments", type: "income" },

    // February 2024
    { id: "t11", date: "2024-02-05", description: "Monthly Salary", amount: 5200, category: "salary", type: "income" },
    { id: "t12", date: "2024-02-08", description: "Valentine's Day Dinner", amount: 185.00, category: "food", type: "expense" },
    { id: "t13", date: "2024-02-10", description: "Internet Bill", amount: 69.99, category: "bills", type: "expense" },
    { id: "t14", date: "2024-02-12", description: "Uber Rides Weekly", amount: 42.50, category: "transport", type: "expense" },
    { id: "t15", date: "2024-02-14", description: "Rental Income - Apartment", amount: 1800, category: "rental", type: "income" },
    { id: "t16", date: "2024-02-17", description: "Concert Tickets", amount: 120.00, category: "entertainment", type: "expense" },
    { id: "t17", date: "2024-02-20", description: "Winter Jacket", amount: 199.99, category: "shopping", type: "expense" },
    { id: "t18", date: "2024-02-22", description: "Gym Membership", amount: 49.99, category: "healthcare", type: "expense" },
    { id: "t19", date: "2024-02-25", description: "Freelance Logo Design", amount: 800, category: "freelance", type: "income" },
    { id: "t20", date: "2024-02-28", description: "Phone Bill", amount: 85.00, category: "bills", type: "expense" },

    // March 2024
    { id: "t21", date: "2024-03-05", description: "Monthly Salary", amount: 5200, category: "salary", type: "income" },
    { id: "t22", date: "2024-03-07", description: "Weekly Groceries", amount: 134.22, category: "food", type: "expense" },
    { id: "t23", date: "2024-03-10", description: "Car Insurance Quarterly", amount: 450.00, category: "bills", type: "expense" },
    { id: "t24", date: "2024-03-13", description: "Stock Dividend - AAPL", amount: 187.30, category: "investments", type: "income" },
    { id: "t25", date: "2024-03-15", description: "Spring Break Trip - Flight", amount: 380.00, category: "travel", type: "expense" },
    { id: "t26", date: "2024-03-17", description: "Spring Break - Hotel", amount: 520.00, category: "travel", type: "expense" },
    { id: "t27", date: "2024-03-20", description: "New Headphones", amount: 249.99, category: "shopping", type: "expense" },
    { id: "t28", date: "2024-03-22", description: "Dental Cleaning", amount: 120.00, category: "healthcare", type: "expense" },
    { id: "t29", date: "2024-03-25", description: "Freelance Consulting", amount: 2200, category: "freelance", type: "income" },
    { id: "t30", date: "2024-03-28", description: "Water & Sewer Bill", amount: 55.00, category: "bills", type: "expense" },

    // April 2024
    { id: "t31", date: "2024-04-05", description: "Monthly Salary", amount: 5500, category: "salary", type: "income" },
    { id: "t32", date: "2024-04-07", description: "Restaurant - Business Lunch", amount: 78.50, category: "food", type: "expense" },
    { id: "t33", date: "2024-04-10", description: "Amazon Shopping", amount: 165.30, category: "shopping", type: "expense" },
    { id: "t34", date: "2024-04-12", description: "Gas and Parking", amount: 68.00, category: "transport", type: "expense" },
    { id: "t35", date: "2024-04-14", description: "Rental Income - Apartment", amount: 1800, category: "rental", type: "income" },
    { id: "t36", date: "2024-04-17", description: "Movie Night + Snacks", amount: 45.00, category: "entertainment", type: "expense" },
    { id: "t37", date: "2024-04-20", description: "Electric & Gas Bill", amount: 112.00, category: "bills", type: "expense" },
    { id: "t38", date: "2024-04-22", description: "Prescription Medication", amount: 32.50, category: "healthcare", type: "expense" },
    { id: "t39", date: "2024-04-25", description: "Udemy Course Bundle", amount: 49.99, category: "education", type: "expense" },
    { id: "t40", date: "2024-04-28", description: "Bond Interest Payment", amount: 150.00, category: "investments", type: "income" },

    // May 2024
    { id: "t41", date: "2024-05-05", description: "Monthly Salary", amount: 5500, category: "salary", type: "income" },
    { id: "t42", date: "2024-05-07", description: "Costco Bulk Shopping", amount: 245.67, category: "food", type: "expense" },
    { id: "t43", date: "2024-05-10", description: "Summer Clothes Shopping", amount: 312.00, category: "shopping", type: "expense" },
    { id: "t44", date: "2024-05-12", description: "Ride Share - Work Commute", amount: 38.00, category: "transport", type: "expense" },
    { id: "t45", date: "2024-05-15", description: "Freelance App Development", amount: 3500, category: "freelance", type: "income" },
    { id: "t46", date: "2024-05-18", description: "Streaming Services Bundle", amount: 45.97, category: "entertainment", type: "expense" },
    { id: "t47", date: "2024-05-20", description: "Home Internet Upgrade", amount: 89.99, category: "bills", type: "expense" },
    { id: "t48", date: "2024-05-22", description: "Annual Eye Exam", amount: 75.00, category: "healthcare", type: "expense" },
    { id: "t49", date: "2024-05-25", description: "Weekend Getaway - Beach", amount: 430.00, category: "travel", type: "expense" },
    { id: "t50", date: "2024-05-28", description: "Dividend Reinvestment", amount: 310.25, category: "investments", type: "income" },

    // June 2024
    { id: "t51", date: "2024-06-05", description: "Monthly Salary + Bonus", amount: 6800, category: "salary", type: "income" },
    { id: "t52", date: "2024-06-07", description: "Father's Day Dinner", amount: 95.00, category: "food", type: "expense" },
    { id: "t53", date: "2024-06-10", description: "New Phone Purchase", amount: 999.00, category: "shopping", type: "expense" },
    { id: "t54", date: "2024-06-12", description: "Car Maintenance", amount: 285.00, category: "transport", type: "expense" },
    { id: "t55", date: "2024-06-14", description: "Rental Income - Apartment", amount: 1800, category: "rental", type: "income" },
    { id: "t56", date: "2024-06-17", description: "Music Festival Tickets", amount: 250.00, category: "entertainment", type: "expense" },
    { id: "t57", date: "2024-06-20", description: "Utility Bills Combined", amount: 178.50, category: "bills", type: "expense" },
    { id: "t58", date: "2024-06-22", description: "Professional Certification Exam", amount: 350.00, category: "education", type: "expense" },
    { id: "t59", date: "2024-06-25", description: "Freelance UI Redesign", amount: 1800, category: "freelance", type: "income" },
    { id: "t60", date: "2024-06-28", description: "Travel Fund Savings", amount: 200.00, category: "other", type: "expense" },
  ];

  return transactions;
};

export const INITIAL_TRANSACTIONS = generateMockTransactions();