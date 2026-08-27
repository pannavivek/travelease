"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ReviewFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") ?? ""
  );

  const [status, setStatus] = useState(
    searchParams.get("status") ?? "all"
  );

  function applyFilters() {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (status !== "all") {
      params.set("status", status);
    }

    router.push(`/dashboard/reviews?${params.toString()}`);
  }

  function resetFilters() {
    setSearch("");
    setStatus("all");

    router.push("/dashboard/reviews");
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-white p-6 md:flex-row md:items-center">
      <input
        type="text"
        placeholder="Search customer, package or review..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">All</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
      </select>

      <button
        onClick={applyFilters}
        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
      >
        Apply
      </button>

      <button
        onClick={resetFilters}
        className="rounded-lg border px-5 py-2 hover:bg-gray-100"
      >
        Reset
      </button>
    </div>
  );
}