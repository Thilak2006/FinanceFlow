import React from "react";
import { Insight } from "../../types";

interface InsightCardProps {
  insight: Insight;
  index: number;
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, index }) => {
  const typeColors = {
    positive: {
      bg: "bg-accent-50 dark:bg-accent-900/20",
      border: "border-accent-200 dark:border-accent-800",
      text: "text-accent-700 dark:text-accent-400",
      badge: "bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-400",
    },
    negative: {
      bg: "bg-danger-50 dark:bg-danger-900/20",
      border: "border-danger-200 dark:border-danger-800",
      text: "text-danger-700 dark:text-danger-400",
      badge: "bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-400",
    },
    neutral: {
      bg: "bg-primary-50 dark:bg-primary-900/20",
      border: "border-primary-200 dark:border-primary-800",
      text: "text-primary-700 dark:text-primary-400",
      badge: "bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400",
    },
    warning: {
      bg: "bg-amber-50 dark:bg-amber-900/20",
      border: "border-amber-200 dark:border-amber-800",
      text: "text-amber-700 dark:text-amber-400",
      badge: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
    },
  };

  const colors = typeColors[insight.type];

  return (
    <div
      className={`glass-card-hover p-5 border-l-4 ${colors.border} animate-slide-up`}
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "both" }}
    >
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
          {insight.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <h4 className="text-sm font-bold text-surface-900 dark:text-surface-100">
              {insight.title}
            </h4>
            <span className={`badge ${colors.badge} flex-shrink-0`}>
              {insight.value}
            </span>
          </div>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1.5 leading-relaxed">
            {insight.description}
          </p>
          {insight.change !== undefined && (
            <div className="mt-3 flex items-center gap-2">
              <span
                className={`text-xs font-semibold ${
                  insight.change > 0
                    ? "text-danger-600 dark:text-danger-400"
                    : "text-accent-600 dark:text-accent-400"
                }`}
              >
                {insight.change > 0 ? "↗" : "↘"} {Math.abs(insight.change).toFixed(1)}% vs last month
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InsightCard;