import { useEffect, useState } from "react";

import { getGrants, searchGrants } from "../services/api";

import AppLayout from "../components/layout/AppLayout";
import WelcomeCard from "../components/dashboard/WelcomeCard";
import StatsGrid from "../components/dashboard/StatsGrid";
import RecentActivity from "../components/dashboard/RecentActivity";
import QuickActions from "../components/dashboard/QuickActions";
import AICopilot from "../components/AICopilot";

function Dashboard() {
  const [grants, setGrants] = useState([]);

  useEffect(() => {
    loadInitialGrants();
  }, []);

  const loadInitialGrants = async () => {
    try {
      const data = await getGrants();
      setGrants(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async (searchData) => {
    try {
      const results = await searchGrants(searchData);
      setGrants(results);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AppLayout>

      <WelcomeCard />

      <div className="mt-8">
        <StatsGrid
          totalGrants={grants.length}
          eligibleGrants={grants.length}
          savedGrants={
            JSON.parse(localStorage.getItem("savedGrants") || "[]").length
          }
          proposalCount={
            JSON.parse(localStorage.getItem("proposalHistory") || "[]").length
          }
        />
      </div>

      {/* AI Copilot */}
      <div className="mt-8">
        <AICopilot onSearch={handleSearch} />
      </div>

      {/* Dashboard Widgets */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <RecentActivity />
        <QuickActions />
      </div>

    </AppLayout>
  );
}

export default Dashboard;