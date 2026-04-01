import React from "react";
import { useApp } from "../../context/AppContext";
import { useInsights } from "../../hooks/useInsights";
import InsightCard from "./InsightCard";
import MonthlyComparison from "./MonthlyComparison";
import EmptyState from "../common/EmptyState";

const InsightsPanel: React.FC = () => {
  const { state } = useApp();
  const insights = useInsights(state.transactions);

  if (state.transactions.length === 0) {
    return (
      <EmptyState
        icon="💡"
        title="No insights available"
        description="Add some transactions to start seeing insights about your spending patterns."
      />
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {insights.slice(0, 4).map((insight, index) => (
          <div
            key={insight.id}
            className={`glass-card p-4 text-center animate-slide-up`}
            style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "both" }}
          >
            <span className="text-2xl">{insight.icon}</span>
            <p className="text-lg font-bold text-surface-900 dark:text-surface-100 mt-2">
              {insight.value}
            </p>
            <p className="text-xs text-surface-500 dark:text-surface-400 mt-1">
              {insight.title}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <MonthlyComparison />

      {/* Detailed Insights */}
      <div>
        <h3 className="text-lg font-bold text-surface-900 dark:text-surface-100 mb-4">
          Detailed Insights
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {insights.map((insight, index) => (
            <InsightCard key={insight.id} insight={insight} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;