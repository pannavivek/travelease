"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function ReviewSort() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const current = searchParams.get("sort") ?? "newest";

  function handleChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const params = new URLSearchParams(searchParams);

    params.set("sort", e.target.value);

    router.replace(
      `${pathname}?${params.toString()}`
    );
  }

  return (
    <div className="flex justify-end">
      <select
        value={current}
        onChange={handleChange}
        className="rounded-lg border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="newest">
          Newest First
        </option>

        <option value="oldest">
          Oldest First
        </option>

        <option value="highest">
          Highest Rating
        </option>

        <option value="lowest">
          Lowest Rating
        </option>
      </select>
    </div>
  );
}