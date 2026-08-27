"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function BookingSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") ?? ""
  );

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (search.trim()) {
      params.set("search", search);
    } else {
      params.delete("search");
    }

    params.set("page", "1");

    router.push(`/my-bookings?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex gap-3"
    >
      <input
        type="text"
        placeholder="Search Package..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border px-4 py-2"
      />

      <button
        className="rounded-lg bg-blue-600 px-6 text-white"
      >
        Search
      </button>
    </form>
  );
}