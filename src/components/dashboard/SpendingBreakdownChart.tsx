import React, { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Sector } from "recharts";
import { useApp } from "../../context/AppContext";
import { useCategorySpending } from "../../hooks/useTransactions";
import { CATEGORIES } from "../../data/mockData";
import { formatCurrency } from "../../utils/formatters";

const SpendingBreakdownChart: React.FC = () => {
  const { state } = useApp();
  const categorySpending = useCategorySpending(state.transactions);
  const [activeIndex, setActiveIndex] = useState<number | undefined>(undefined);

  const chartData = categorySpending.map((cs) => ({
    name: CATEGORIES[cs.category].name,
    value: cs.amount,
    icon: CATEGORIES[cs.category].icon,
    color: CATEGORIES[cs.category].color,
    percentage: cs.percentage,
    count: cs.count,
  }));

  const renderActiveShape = (props: any) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload } = props;
    return (
      <g>
        <text x={cx} y={cy - 10} textAnchor="middle" className="text-sm font-semibold fill-surface-900 dark:fill-surface-100">
          {payload.icon} {payload.name}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" className="text-lg font-bold fill-surface-900 dark:fill-surface-100">
          {formatCurrency(payload.value)}
        </text>
        <text x={cx} y={cy + 32} textAnchor="middle" className="text-xs fill-surface-400">
          {payload.percentage}% of total
        </text>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 8}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 12}
          outerRadius={outerRadius + 16}
          fill={fill}
        />
      </g>
    );
  };

  return (
    <div className="glass-card p-5 lg:p-6 animate-slide-up" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
      <div className="mb-6">
        <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100">
          Spending Breakdown
        </h3>
        <p className="text-sm text-surface-500 dark:text-surface-400">
          Expenses by category
        </p>
      </div>

      {chartData.length > 0 ? (
        <div className="flex flex-col lg:flex-row items-center gap-6">
          <div className="w-full lg:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={3}
                  dataKey="value"
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  onMouseEnter={(_, index) => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(undefined)}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="w-full lg:w-1/2 space-y-2 max-h-64 overflow-y-auto pr-2">
            {chartData.map((item, index) => (
              <div
                key={item.name}
                className={`flex items-center gap-3 p-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  activeIndex === index
                    ? "bg-surface-100 dark:bg-surface-800"
                    : "hover:bg-surface-50 dark:hover:bg-surface-800/50"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(undefined)}
              >
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm flex-shrink-0">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">
                      {item.name}
                    </span>
                    <span className="text-sm font-semibold text-surface-900 dark:text-surface-100 ml-2">
                      {formatCurrency(item.value)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 bg-surface-100 dark:bg-surface-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
                <span className="text-xs font-semibold text-surface-400 flex-shrink-0 w-12 text-right">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 text-surface-400">
          No expense data available
        </div>
      )}
    </div>
  );
};

export default SpendingBreakdownChart;