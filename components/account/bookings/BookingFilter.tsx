"use client";

import { useRouter, useSearchParams } from "next/navigation";

const statuses = [
  { label: "All Status", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export default function BookingFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const current =
    searchParams.get("status") ?? "all";

  function handleChange(
    e: React.ChangeEvent<HTMLSelectElement>
  ) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    const value = e.target.value;

    if (value === "all") {
      params.delete("status");
    } else {
      params.set("status", value);
    }

    params.set("page", "1");

    router.push(
      `/account/bookings?${params.toString()}`
    );
  }

  return (
    <select
      value={current}
      onChange={handleChange}
      className="rounded-lg border bg-white px-4 py-2.5 outline-none transition focus:border-blue-600"
    >
      {statuses.map((status) => (
        <option
          key={status.value}
          value={status.value}
        >
          {status.label}
        </option>
      ))}
    </select>
  );
}