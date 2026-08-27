"use client";

import { useState } from "react";
import { updateProfile } from "@/lib/account/actions/updateProfile";
import { toast } from "sonner";
import AvatarUpload from "./AvatarUpload";

type Profile = {
  id: string;
  name: string | null;
  avatar: string | null;
  phone: string | null;
  address: string | null;
};

type Props = {
  profile: Profile;
  email: string;
};

export default function ProfileForm({
  profile,
  email,
}: Props) {
  const [name, setName] = useState(profile.name ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [address, setAddress] = useState(profile.address ?? "");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
  try {
    setLoading(true);

    await updateProfile({
      name,
      phone,
      address,
    });

    toast.success("Profile updated successfully.");
  } catch (error) {
    toast.error(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="rounded-2xl border bg-white p-8 shadow-sm">

      <h2 className="mb-8 text-2xl font-bold">
        Profile Information
      </h2>

      {/* Avatar */}
      <div className="mb-10 flex items-center gap-5">

        <AvatarUpload
            name={name}
            avatar={profile.avatar}
        />

        <div>
            <h3 className="text-xl font-semibold">
            {name || "User"}
            </h3>

            <p className="text-gray-500">
            Click the camera icon to change your profile picture.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Accepted formats: JPG, PNG, WEBP • Max size: 2 MB
            </p>
        </div>

        </div>

      {/* Form */}
      <div className="grid gap-6">

        {/* Name */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Full Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Email
          </label>

          <input
            type="email"
            value={email}
            readOnly
            className="w-full cursor-not-allowed rounded-xl border bg-gray-100 px-4 py-3 text-gray-500"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Phone
          </label>

          <input
            type="text"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            placeholder="Enter your phone number"
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Address */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            Address
          </label>

          <textarea
            rows={4}
            value={address}
            onChange={(e) =>
              setAddress(e.target.value)
            }
            placeholder="Enter your address"
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Save Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
            {loading ? "Saving..." : "Save Changes"}
            </button>
        </div>

      </div>

    </div>
  );
}