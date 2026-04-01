import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./components/layout/Layout";
import SummaryCards from "./components/dashboard/SummaryCards";
import BalanceTrendChart from "./components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "./components/dashboard/SpendingBreakdownChart";
import RecentTransactions from "./components/dashboard/RecentTransactions";
import TransactionList from "./components/transactions/TransactionList";
import TransactionModal from "./components/transactions/TransactionModal";
import InsightsPanel from "./components/insights/InsightsPanel";

const DashboardView: React.FC = () => {
  return (
    <div className="space-y-6">
      <SummaryCards />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
      <RecentTransactions />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { state } = useApp();

  const renderView = () => {
    switch (state.currentView) {
      case "dashboard":
        return <DashboardView />;
      case "transactions":
        return <TransactionList />;
      case "insights":
        return <InsightsPanel />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <Layout>
      {renderView()}
      <TransactionModal />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
};

export default App;