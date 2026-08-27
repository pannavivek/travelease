import WelcomeCard from "@/components/account/WelcomeCard";
import UserInfoCard from "@/components/account/UserInfoCard";
import StatsGrid from "@/components/account/StatsGrid";
import RecentBookings from "@/components/account/RecentBookings";

import { getUserProfile } from "@/lib/account/getUserProfile";
import { getDashboardStats } from "@/lib/account/getDashboardStats";
import { getRecentBookings } from "@/lib/account/getRecentBookings";

export default async function AccountPage() {
  const [profile, stats, recentBookings] = await Promise.all([
    getUserProfile(),
    getDashboardStats(),
    getRecentBookings(),
    ]);
  return (
  <div className="space-y-6">
    <WelcomeCard
      name={profile.name}
    />

    <StatsGrid
      stats={stats}
    />

    <div className="grid gap-6 lg:grid-cols-2">
      <UserInfoCard
        name={profile.name}
        email={profile.email}
        phone={profile.phone}
      />
    </div>

    <RecentBookings
      bookings={recentBookings}
    />
  </div>
);
}