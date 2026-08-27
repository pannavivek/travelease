import StatsCard from "./StatsCard";
import type { DashboardStats } from "@/lib/account/getDashboardStats";

type StatsGridProps = {
  stats: DashboardStats;
};

export default function StatsGrid({
  stats,
}: StatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <StatsCard
        title="Total Bookings"
        value={stats.total}
      />

      <StatsCard
        title="Pending"
        value={stats.pending}
      />

      <StatsCard
        title="Confirmed"
        value={stats.confirmed}
      />

      <StatsCard
        title="Completed"
        value={stats.completed}
      />

      <StatsCard
        title="Cancelled"
        value={stats.cancelled}
      />
    </div>
  );
}