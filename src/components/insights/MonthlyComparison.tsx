import React from "react";
import {
  BarChart,
  Bar,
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

const MonthlyComparison: React.FC = () => {
  const { state } = useApp();
  const monthlyData = useMonthlyData(state.transactions);
  const { isDark } = useTheme();

  const gridColor = isDark ? "#334155" : "#e2e8f0";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload) return null;
    return (
      <div className="glass-card p-3 shadow-lg border">
        <p className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 text-sm">
            <div className="w-2.5 h-2.5 rounded" style={{ backgroundColor: entry.color }} />
            <span className="text-surface-500 capitalize">{entry.name}:</span>
            <span className="font-semibold text-surface-900 dark:text-surface-100">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="glass-card p-5 lg:p-6 animate-slide-up" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
      <div className="mb-6">
        <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100">
          Monthly Comparison
        </h3>
        <p className="text-sm text-surface-500 dark:text-surface-400">
          Income vs Expenses by month
        </p>
      </div>

      <div className="h-72 lg:h-80">
        {monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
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
              <Legend
                wrapperStyle={{ paddingTop: "12px", fontSize: "13px" }}
              />
              <Bar
                dataKey="income"
                fill="#22c55e"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey="expenses"
                fill="#ef4444"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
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

export default MonthlyComparison;