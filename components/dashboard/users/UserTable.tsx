import Link from "next/link";
import type { User } from "@/types/user";


type Props = {
  users: User[];
  total: number;
  currentPage: number;
  totalPages: number;
};

export default function UserTable({
  users,
  total,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <div className="border-b px-6 py-4">
        <h2 className="text-lg font-semibold">
          Users ({total})
        </h2>
      </div>

      {users.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          No users found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr className="text-left text-sm font-semibold text-gray-700">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Bookings</th>
                <th className="px-6 py-4">Joined</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium">
                    <Link
                      href={`/dashboard/users/${user.id}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {user.name || "-"}
                    </Link>
                  </td>

                  <td className="px-6 py-4">
                    {user.email || "-"}
                  </td>

                  <td className="px-6 py-4">
                    {user.phone || "-"}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    {user.bookingCount}
                  </td>

                  <td className="px-6 py-4">
                    {new Date(
                      user.created_at
                    ).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}