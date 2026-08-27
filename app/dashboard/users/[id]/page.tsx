import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getUserById } from "@/lib/users/getUserById";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function UserDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const { profile, bookings } =
    await getUserById(id);

  if (!profile) {
    notFound();
  }

  const totalSpent = bookings.reduce(
    (sum, booking) => sum + booking.total_price,
    0
  );

  return (
    <div className="space-y-8">
      {/* Heading */}
        <div className="space-y-4">
            <Link
                href="/dashboard/users"
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:underline"
            >
                ← Back to Users
            </Link>

            <div className="flex items-center justify-between rounded-xl border bg-white p-6 shadow-sm">
                <div className="flex items-center gap-5">
                    {profile.avatar ? (
                        <Image
                        src={profile.avatar}
                        alt={profile.name ?? "User"}
                        width={72}
                        height={72}
                        className="rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-600">
                        {profile.name?.charAt(0).toUpperCase() ?? "U"}
                        </div>
                    )}

                    <div>
                        <h1 className="text-3xl font-bold">
                        {profile.name}
                        </h1>

                        <p className="mt-1 text-gray-500">
                        {profile.role === "admin"
                            ? "Administrator"
                            : "Registered User"}
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                        Member since{" "}
                        {new Date(profile.created_at).toLocaleDateString(
                            "en-IN",
                            {
                            month: "short",
                            year: "numeric",
                            }
                        )}
                        </p>
                    </div>
                </div>
                <Link
                    href="#"
                    className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-50"
                    >
                    Edit User
                </Link>
            </div>
        </div>

      {/* Profile */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-semibold">
          Profile
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <Info
            label="Name"
            value={profile.name}
          />

          <Info
            label="Email"
            value={profile.email}
          />

          <Info
            label="Phone"
            value={profile.phone}
          />

          <Info
            label="Address"
            value={profile.address}
          />

          <Info
            label="Role"
            value={profile.role}
          />

          <Info
            label="Joined"
            value={new Date(
              profile.created_at
            ).toLocaleDateString("en-IN")}
          />
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-gray-500">
            Total Bookings
          </p>

          <h3 className="mt-2 text-3xl font-bold">
            {bookings.length}
          </h3>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-gray-500">
            Total Spent
          </p>

          <h3 className="mt-2 text-3xl font-bold text-green-600">
            ₹
            {totalSpent.toLocaleString("en-IN")}
          </h3>
        </div>
      </div>

      {/* Booking History */}
      <div className="rounded-xl border bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold">
            Booking History
          </h2>
        </div>

        {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center">
                <div className="text-5xl">📦</div>

                <h3 className="mt-4 text-xl font-semibold">
                    No Bookings Yet
                </h3>

                <p className="mt-2 text-gray-500">
                    This user has not booked any travel package.
                </p>
        </div>
        ) : (
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left">
                  Package
                </th>

                <th className="px-6 py-4 text-left">
                  Travel Date
                </th>

                <th className="px-6 py-4 text-left">
                  Status
                </th>

                <th className="px-6 py-4 text-left">
                  Total
                </th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t"
                >
                  <td className="px-6 py-4">
                    {booking.package ? (
                        <Link
                        href={`/packages/${booking.package.slug}`}
                        className="font-medium text-blue-600 hover:underline"
                        target="_blank"
                        >
                        {booking.package.title}
                        </Link>
                    ) : (
                        "-"
                    )}
                    </td>

                  <td className="px-6 py-4">
                    {booking.travel_date}
                  </td>

                  <td className="px-6 py-4">
                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        booking.status === "confirmed"
                            ? "bg-green-100 text-green-700"
                            : booking.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : booking.status === "cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                    >
                        {booking.status.charAt(0).toUpperCase() +
                        booking.status.slice(1)}
                    </span>
                    </td>

                  <td className="px-6 py-4">
                    ₹
                    {booking.total_price.toLocaleString(
                      "en-IN"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="mt-1 font-medium">
        {value || "-"}
      </p>
    </div>
  );
}