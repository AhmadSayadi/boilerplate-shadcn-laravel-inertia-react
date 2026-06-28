import { Head } from "@inertiajs/react";
import DashboardLayout, { Main } from "@/Layouts/DashboardLayout";
import { MetricCards } from "@/components/dashboard/MetricCards";
import { PerformanceOverview } from "@/components/dashboard/PerformanceOverview";
import { RecentCustomers } from "@/components/dashboard/RecentCustomers";

const Index = () => {
  return (
    <DashboardLayout>
      <Head title="Overview" />
      <Main>
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
        </div>
        <div className="space-y-4">
          <MetricCards />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
            <div className="col-span-1 lg:col-span-4">
              <PerformanceOverview />
            </div>
            <div className="col-span-1 lg:col-span-3">
              <RecentCustomers />
            </div>
          </div>
        </div>
      </Main>
    </DashboardLayout>
  );
};

export default Index;
