"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { toast } from "sonner";

export default function LogoutButton() {
  const supabase = createClient();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (loading) return;

    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      toast.error("Failed to logout.");
      setLoading(false);
      return;
    }

    toast.success("Logged out successfully 👋");

    setTimeout(() => {
      router.replace("/login");
      router.refresh();
    }, 500);
  }

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className="flex  gap-3 rounded-lg px-4 py-3 text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <LogOut size={20} />
      <span>{loading ? "Logging out..." : "Logout"}</span>
    </button>
  );
}