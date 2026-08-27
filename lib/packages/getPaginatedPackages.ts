import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";

type GetPaginatedPackagesParams = {
  page?: number;
  limit?: number;
  search?: string;
};

type GetPaginatedPackagesResponse = {
  packages: Package[];
  total: number;
  totalPages: number;
  currentPage: number;
};

export async function getPaginatedPackages({
  page = 1,
  limit = 6,
  search = "",
}: GetPaginatedPackagesParams = {}): Promise<GetPaginatedPackagesResponse> {
  const supabase = await createClient();

  // Count Query
  let countQuery = supabase
    .from("packages")
    .select("*", {
      count: "exact",
      head: true,
    });

  if (search.trim()) {
    countQuery = countQuery.or(
      `title.ilike.%${search}%,location.ilike.%${search}%,description.ilike.%${search}%`
    );
  }

  const { count, error: countError } = await countQuery;

  if (countError) {
    throw new Error(countError.message);
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (page > totalPages) {
    return {
      packages: [],
      total,
      totalPages,
      currentPage: page,
    };
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  // Data Query
  let dataQuery = supabase
    .from("packages")
    .select("*")
    .order("created_at", { ascending: false });

  if (search.trim()) {
    dataQuery = dataQuery.or(
      `title.ilike.%${search}%,location.ilike.%${search}%,description.ilike.%${search}%`
    );
  }

  const { data, error } = await dataQuery.range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  return {
    packages: (data ?? []) as Package[],
    total,
    totalPages,
    currentPage: page,
  };
}