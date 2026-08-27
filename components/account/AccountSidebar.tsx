"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  User,
  Settings,
} from "lucide-react";

import LogoutButton from "@/components/common/LogoutButton";

type AccountSidebarProps = {
  name: string;
};

const menuItems = [
  {
    label: "Dashboard",
    href: "/account",
    icon: LayoutDashboard,
  },
  {
    label: "My Bookings",
    href: "/account/bookings",
    icon: BriefcaseBusiness,
  },
   {
    label: "My Reviews",
    href: "/account/reviews",
    icon: BriefcaseBusiness,
  },
  {
    label: "Profile",
    href: "/account/profile",
    icon: User,
  },
  {
    label: "Settings",
    href: "/account/settings",
    icon: Settings,
  },
];

export default function AccountSidebar({
  name,
}: AccountSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-screen w-72 flex-col border-r bg-white">
      {/* Logo */}
      <div className="border-b p-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-3xl font-bold text-blue-600"
        >
          ✈️
          <span>TravelEase</span>
        </Link>
      </div>

      {/* User */}
      <div className="border-b p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white">
            {name.charAt(0).toUpperCase()}
          </div>

          <div>
            <p className="font-semibold">{name}</p>

            <p className="text-sm text-gray-500">
              Traveler
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/account"
              ? pathname === "/account"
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

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="border-t p-4">
        <LogoutButton />
      </div>
    </aside>
  );
}