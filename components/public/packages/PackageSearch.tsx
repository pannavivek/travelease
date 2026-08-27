"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function PackageSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState(
    searchParams.get("search") ?? ""
  );

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (keyword.trim()) {
      params.set("search", keyword.trim());
    } else {
      params.delete("search");
    }

    // New search always starts from page 1
    params.set("page", "1");

    router.push(`/packages?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="mb-10 flex w-full max-w-xl items-center gap-3"
    >
      <div className="relative flex-1">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search packages..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-3 pl-12 pr-4 outline-none transition focus:border-blue-600"
        />
      </div>

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}