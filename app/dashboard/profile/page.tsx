import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Shield,
  CalendarDays,
  Pencil,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

export default async function ProfilePage() {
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
    <div className="mx-auto max-w-5xl space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          Profile Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your account information.
        </p>
      </div>

      <div className="rounded-2xl border bg-white p-10 shadow-sm">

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
            

          <h2 className="mt-5 text-3xl font-bold">
            {profile?.name || "User"}
          </h2>

          
          <span className="mt-3 rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700 capitalize">
            {profile?.role}
          </span>

          <p className="mt-5  font-bold">TravelEase</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <div className="flex items-center gap-3">
            <Mail size={20} />
            <span>{user.email}</span>
          </div>

          <div className="flex items-center gap-3">
            <Phone size={20} />
            <span>{profile?.phone || "Not Added"}</span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin size={20} />
            <span>{profile?.address || "Not Added"}</span>
          </div>

          <div className="flex items-center gap-3">
            <Shield size={20} />
            <span className="capitalize">
              {profile?.role}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <CalendarDays size={20} />
            <span>
              Joined{" "}
              {new Date(
                profile.created_at
              ).toLocaleDateString()}
            </span>
          </div>

        </div>

        <div className="mt-10">

          <Link
            href="/dashboard/profile/edit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Pencil size={18} />
            Edit Profile
          </Link>

        </div>

      </div>

    </div>
  );
}