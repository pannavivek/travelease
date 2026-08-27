import {
  Users,
  Package,
  CalendarCheck,
  IndianRupee,
  Clock3,
  CircleCheckBig,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import StatsCard from "@/components/dashboard/StatsCard";
import { getDashboardStats } from "@/lib/dashboard/getDashboardStats";
import {
  getDashboardOverview,
  type RecentBooking,
  type RecentUser,
} from "@/lib/dashboard/getDashboardOverview";
import { getTopPackages } from "@/lib/dashboard/getTopPackages";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

const overview = await getDashboardOverview();

const topPackages = await getTopPackages();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to TravelEase Admin Dashboard.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={stats.totalUsers}
          icon={<Users size={28} />}
        />

        <StatsCard
          title="Total Packages"
          value={stats.totalPackages}
          icon={<Package size={28} />}
        />

        <StatsCard
          title="Total Bookings"
          value={stats.totalBookings}
          icon={<CalendarCheck size={28} />}
        />

        <StatsCard
          title="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString(
            "en-IN"
          )}`}
          icon={<IndianRupee size={28} />}
        />

        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={<Clock3 size={28} />}
        />

        <StatsCard
          title="Confirmed"
          value={stats.confirmed}
          icon={<CircleCheckBig size={28} />}
        />

        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={<CheckCircle2 size={28} />}
        />

        <StatsCard
          title="Cancelled"
          value={stats.cancelled}
          icon={<XCircle size={28} />}
        />
      </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Bookings */}

            <div className="rounded-xl border bg-white shadow-sm">
              <div className="border-b p-5">
                <h2 className="text-xl font-semibold">
                  Recent Bookings
                </h2>
              </div>

              <div className="divide-y">
                {overview.recentBookings.length === 0 ? (
                  <p className="p-5 text-gray-500">
                    No bookings found.
                  </p>
                ) : (
                  overview.recentBookings.map(
                    (booking: RecentBooking) => (
                      <div
                        key={booking.id}
                        className="flex items-center justify-between p-5"
                      >
                        <div>
                          <p className="font-medium">
                            {booking.profiles?.name ??
                              "Unknown User"}
                          </p>

                          <p className="text-sm text-gray-500">
                            {booking.packages?.title}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold">
                            ₹
                            {booking.total_price.toLocaleString(
                              "en-IN"
                            )}
                          </p>

                          <p className="text-sm capitalize text-gray-500">
                            {booking.status}
                          </p>
                        </div>
                      </div>
                    )
                  )
                )}
              </div>
            </div>

            {/* Recent Users */}

            <div className="rounded-xl border bg-white shadow-sm">
              <div className="border-b p-5">
                <h2 className="text-xl font-semibold">
                  Recent Users
                </h2>
              </div>

              <div className="divide-y">
                {overview.recentUsers.length === 0 ? (
                  <p className="p-5 text-gray-500">
                    No users found.
                  </p>
                ) : (
                  overview.recentUsers.map(
                    (user: RecentUser) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-5"
                      >
                        <div>
                          <p className="font-medium">
                            {user.name}
                          </p>

                          <p className="text-sm text-gray-500">
                            {user.email}
                          </p>
                        </div>

                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium capitalize text-blue-700">
                          {user.role}
                        </span>
                      </div>
                    )
                  )
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-white shadow-sm">
  <div className="border-b p-5">
    <h2 className="text-xl font-semibold">
      Most Booked Packages
    </h2>
  </div>

  <div className="divide-y">
    {topPackages.length === 0 ? (
      <p className="p-5 text-gray-500">
        No packages found.
      </p>
    ) : (
      topPackages.map((pkg, index) => (
        <div
          key={pkg.package_id}
          className="flex items-center justify-between p-5"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {index + 1}
            </span>

            <div>
              <p className="font-medium">
                {pkg.packages?.title ?? "Unknown Package"}
              </p>

              <p className="text-sm text-gray-500">
                {pkg.packages?.slug}
              </p>
            </div>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            {pkg.bookings} Bookings
          </span>
        </div>
      ))
    )}
  </div>
</div>
    </div>
  );
}