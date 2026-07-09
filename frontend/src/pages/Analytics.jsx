import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import AnalyticsCharts from "../components/AnalyticsCharts";


export default function Analytics() {

  return (
    <AppLayout>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-white">
          Analytics
        </h1>

        <p className="mt-2 text-slate-400">
          Visual insights about your grant activities.
        </p>

      </div>

      <AnalyticsCharts
  savedGrants={JSON.parse(localStorage.getItem("savedGrants") || "[]")}
  notifications={JSON.parse(localStorage.getItem("notifications") || "[]")}
  proposals={JSON.parse(localStorage.getItem("proposalHistory") || "[]")}
/>

    </AppLayout>
  );
}