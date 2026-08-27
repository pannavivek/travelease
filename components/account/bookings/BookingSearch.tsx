"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  useRouter,
  useSearchParams,
} from "next/navigation";

export default function BookingSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") ?? ""
  );

  function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (search.trim()) {
      params.set("search", search.trim());
    } else {
      params.delete("search");
    }

    params.set("page", "1");

    router.push(
      `/account/bookings?${params.toString()}`
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative"
    >
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search package..."
        value={search}
        onChange={(e) => {
          const value = e.target.value;

          setSearch(value);

          // Auto reset when search is cleared
          if (value.trim() === "") {
            const params = new URLSearchParams(
              searchParams.toString()
            );

            params.delete("search");
            params.set("page", "1");

            router.push(
              `/account/bookings?${params.toString()}`
            );
          }
        }}
        className="w-full rounded-lg border py-2.5 pl-10 pr-4 outline-none transition focus:border-blue-600 md:w-80"
      />
    </form>
  );
}