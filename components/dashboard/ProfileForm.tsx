"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

type Profile = {
  id: string;
  name: string | null;
  phone: string | null;
  address: string | null;
  avatar: string | null;
};

export default function ProfileForm({
  profile,
}: {
  profile: Profile;
}) {
  const supabase = createClient();
  const router = useRouter();

  const [name, setName] = useState(profile.name ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [address, setAddress] = useState(profile.address ?? "");
  const [loading, setLoading] = useState(false);
  const [avatar, setAvatar] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    let avatarUrl = profile?.avatar || null;

        if (avatar) {
        const filePath = `${profile.id}/avatar.webp`;

        const { error: uploadError } = await supabase.storage
            .from("avatars")
            .upload(filePath, avatar, {
            upsert: true,
            });

        if (uploadError) {
            setLoading(false);
            toast.error(uploadError.message);
            return;
        }

        const { data } = supabase.storage
            .from("avatars")
            .getPublicUrl(filePath);

        avatarUrl = `${data.publicUrl}?t=${Date.now()}`;
        }

    const { error } = await supabase
        .from("profiles")
        .update({
            name,
            phone,
            address,
            avatar: avatarUrl,
        })
        .eq("id", profile.id);

    if (error) {
        toast.error(error.message);
        } else {
        toast.success("Profile updated successfully!");

        setAvatar(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }

        router.refresh();
        }

        setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block mb-1 font-medium">
          Name
        </label>

        <input
          className="w-full rounded border p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">
          Phone
        </label>

        <input
          className="w-full rounded border p-2"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <div>
         <label className="block">
          <span className="mb-2 block font-medium">
            Address
          </span>

          <textarea
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full rounded-lg border p-3"
          />
        </label>
      </div>

      <div>
        <label className="block mb-1 font-medium">
            Avatar
        </label>

        <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (!file) {
                toast.error("Please select an image.");
                return;
              }

              const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
              ];

              if (!allowedTypes.includes(file.type)) {
                toast.error(
                  "Only JPG, PNG, and WEBP images are allowed."
                );

                e.target.value = "";
                return;
              }

              const maxSize = 2 * 1024 * 1024; // 2 MB

              if (file.size > maxSize) {
                toast.error("Image must be smaller than 2 MB.");

                e.target.value = "";
                return;
              }

              setAvatar(file);
            }}
            />

            <p className="mt-2 text-sm text-gray-500">
              Accepted formats: JPG, PNG, WEBP • Max size: 2 MB
            </p>
        </div>

      <button
        disabled={loading}
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        {loading ? "Saving..." : "Save Profile"}
      </button>

    
    </form>
  );
}