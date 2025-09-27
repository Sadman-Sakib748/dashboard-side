"use client"

import { DashboardLayout } from "@/components/pages/DashboardLayout";
import { DashboardOverview } from "./[dashboardLayout]/DashboardOverview/page";

export default function Home() {
  return (
    <div>
       <DashboardLayout>
      <DashboardOverview />
    </DashboardLayout>
    </div>
  );
}
