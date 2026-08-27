import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export default async function AccountHeader() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("name, avatar")
    .eq("id", user.id)
    .single();

  const name = profile?.name ?? "User";
  const initial = name.charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-end border-b bg-white px-8 py-5">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
          {initial}
        </div>

        <div>
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">My Account</p>
        </div>
      </div>
    </header>
  );
}