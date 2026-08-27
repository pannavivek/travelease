import { getUsers } from "@/lib/users/getUsers";
import UserTable from "@/components/dashboard/users/UserTable";
import UserSearch from "@/components/dashboard/users/UserSearch";
import UserPagination from "@/components/dashboard/users/UserPagination";

type Props = {
  searchParams: Promise<{
    search?: string;
    page?: string;
  }>;
};

export default async function UsersPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const search = params.search ?? "";
  const page = Number(params.page ?? "1");

  const result = await getUsers({
    search,
    page,
    limit: 6,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Users
        </h1>

        <p className="mt-2 text-gray-500">
          Manage registered users.
        </p>
      </div>

      <UserSearch />

      <UserTable
        users={result.users}
        total={result.total}
        currentPage={result.currentPage}
        totalPages={result.totalPages}
      />

      <UserPagination
        currentPage={result.currentPage}
        totalPages={result.totalPages}
      />
    </div>
  );
}