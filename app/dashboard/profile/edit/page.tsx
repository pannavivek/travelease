import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  CalendarDays,
  Mail,
  Shield,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import ProfileForm from "@/components/dashboard/ProfileForm";

export default async function EditProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Edit Profile
          </h1>

          <p className="mt-2 text-gray-500">
            Update your personal information.
          </p>
        </div>

        <Link
          href="/dashboard/profile"
          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 transition hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
          Back
        </Link>
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
        {/* Left Profile Card */}
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <div className="flex flex-col items-center">
            {profile?.avatar ? (
                <Image
                  src={profile.avatar}
                  alt="Avatar"
                  width={120}
                  height={120}
                  className="rounded-full border object-cover"
                  priority
                />
                
              ) : (
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-blue-100 text-4xl font-bold text-blue-600">
                  {profile?.name?.charAt(0).toUpperCase() ??
                    "U"}
                    
                </div>
              )}

            <h2 className="mt-5 text-2xl font-bold">
              {profile?.name || "User"}
            </h2>

            <span className="mt-3 rounded-full bg-blue-100 px-4 py-1 text-sm font-medium capitalize text-blue-700">
              {profile?.role}
            </span>
          </div>

          <div className="mt-8 space-y-5">
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-gray-500" />
              <span>{user.email}</span>
            </div>

            <div className="flex items-center gap-3">
              <Shield size={18} className="text-gray-500" />
              <span className="capitalize">
                {profile?.role}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <CalendarDays
                size={18}
                className="text-gray-500"
              />

              <span>
                Joined{" "}
                {profile?.created_at
                  ? new Date(
                      profile.created_at
                    ).toLocaleDateString("en-IN")
                  : "-"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-semibold">
            Update Information
          </h2>

          <ProfileForm profile={profile} />
        </div>
      </div>
    </div>
  );
}