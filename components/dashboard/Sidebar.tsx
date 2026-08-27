"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  CalendarDays,
  Users,
  Star,
  User,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Packages",
    href: "/dashboard/packages",
    icon: Package,
  },
  {
    name: "Bookings",
    href: "/dashboard/bookings",
    icon: CalendarDays,
  },
  {
    name: "Users",
    href: "/dashboard/users",
    icon: Users,
  },
  {
    name: "Reviews",
    href: "/dashboard/reviews",
    icon: Star,
  },
  {
    name: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 h-screen w-64 border-r bg-white">
      <div className="border-b p-6">
        <Link
          href="/dashboard"
          className="text-2xl font-bold text-blue-600"
        >
          TravelEase
        </Link>
      </div>

      <nav className="space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg border-l-4 px-4 py-3 transition-all ${
                isActive
                  ? "border-blue-600 bg-blue-50 font-semibold text-blue-600"
                  : "border-transparent text-gray-700 hover:border-blue-300 hover:bg-gray-100 hover:text-blue-600"
              }`}
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}