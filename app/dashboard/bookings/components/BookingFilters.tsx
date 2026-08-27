"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BookingFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") ?? ""
  );

  const status = searchParams.get("status") ?? "all";

  function applyFilters(newSearch: string, newStatus: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (newSearch.trim()) {
      params.set("search", newSearch.trim());
    } else {
      params.delete("search");
    }

    if (newStatus !== "all") {
      params.set("status", newStatus);
    } else {
      params.delete("status");
    }

    router.push(`/dashboard/bookings?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      <input
        type="text"
        placeholder="Search customer or package..."
        value={search}
        onChange={(e) => {
          const value = e.target.value;
          setSearch(value);
          applyFilters(value, status);
        }}
        className="w-full rounded-lg border px-4 py-2 md:max-w-md"
      />

      <select
        value={status}
        onChange={(e) => applyFilters(search, e.target.value)}
        className="rounded-lg border px-4 py-2"
      >
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="confirmed">Confirmed</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  );
}