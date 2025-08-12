// app/page.tsx
import Navbar from "@/components/Navbar";
import SubscriptionTable from "@/components/SubscriptionTable";
import MonthlySpendingChart from "@/components/Graphs/MonthlySpendingChart";
import CategoryPieChart from "@/components/Graphs/CategoryPieChart";
import TrendsLineChart from "@/components/Graphs/TrendsLineChart";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Top Charts */}
        <SubscriptionTable />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MonthlySpendingChart />
          <CategoryPieChart />
        </div>

        {/* Trends Chart */}
        {/* <TrendsLineChart /> */}

        {/* Table */}
        
      </main>
    </div>
  );
}
