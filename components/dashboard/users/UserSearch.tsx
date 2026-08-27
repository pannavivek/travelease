"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function UserSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [value, setValue] = useState(
    searchParams.get("search") ?? ""
  );

  function handleSearch(value: string) {
    setValue(value);

    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    params.delete("page");

    router.push(`/dashboard/users?${params.toString()}`);
  }

  return (
    <input
      type="text"
      placeholder="Search users..."
      value={value}
      onChange={(e) => handleSearch(e.target.value)}
      className="w-full rounded-lg border px-4 py-3 md:w-80"
    />
  );
}