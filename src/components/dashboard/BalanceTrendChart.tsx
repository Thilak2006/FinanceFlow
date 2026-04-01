import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useApp } from "../../context/AppContext";
import { useMonthlyData } from "../../hooks/useTransactions";
import { formatCurrency } from "../../utils/formatters";
import { useTheme } from "../../context/ThemeContext";

type ChartView = "both" | "income" | "expenses" | "balance";

const BalanceTrendChart: React.FC = () => {
  const { state } = useApp();
  const monthlyData = useMonthlyData(state.transactions);
  const { isDark } = useTheme();
  const [chartView, setChartView] = useState<ChartView>("both");

  const views: { id: ChartView; label: string }[] = [
    { id: "both", label: "All" },
    { id: "income", label: "Income" },
    { id: "expenses", label: "Expenses" },
    { id: "balance", label: "Balance" },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="glass-card p-3 shadow-lg border">
        <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-surface-500 dark:text-surface-400 capitalize">{entry.name}:</span>
            <span className="font-semibold text-surface-900 dark:text-surface-100">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const gridColor = isDark ? "#334155" : "#e2e8f0";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  return (
    <div className="glass-card p-5 lg:p-6 animate-slide-up" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100">
            Balance Trend
          </h3>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            Monthly income vs expenses overview
          </p>
        </div>
        <div className="flex bg-surface-100 dark:bg-surface-800 rounded-xl p-1">
          {views.map((view) => (
            <button
              key={view.id}
              onClick={() => setChartView(view.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                chartView === view.id
                  ? "bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm"
                  : "text-surface-500 hover:text-surface-700 dark:hover:text-surface-300"
              }`}
            >
              {view.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 lg:h-80">
        {monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: textColor }}
                tickLine={false}
                axisLine={{ stroke: gridColor }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: textColor }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CustomTooltip />} />
              {(chartView === "both" || chartView === "income") && (
                <Area
                  type="monotone"
                  dataKey="income"
                  stroke="#22c55e"
                  strokeWidth={2.5}
                  fill="url(#incomeGradient)"
                  dot={{ fill: "#22c55e", r: 4, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, strokeWidth: 2 }}
                />
              )}
              {(chartView === "both" || chartView === "expenses") && (
                <Area
                  type="monotone"
                  dataKey="expenses"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  fill="url(#expenseGradient)"
                  dot={{ fill: "#ef4444", r: 4, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, strokeWidth: 2 }}
                />
              )}
              {chartView === "balance" && (
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#3b82f6"
                  strokeWidth={2.5}
                  fill="url(#balanceGradient)"
                  dot={{ fill: "#3b82f6", r: 4, strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 6, strokeWidth: 2 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-surface-400">
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

export default BalanceTrendChart;