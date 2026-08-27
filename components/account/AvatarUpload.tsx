"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Camera, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { uploadAvatar } from "@/lib/account/actions/uploadAvatar";

type Props = {
  name: string;
  avatar: string | null;
};

export default function AvatarUpload({
  name,
  avatar,
}: Props) {
  const router = useRouter();

  const inputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);

  const initial = name
    ? name.charAt(0).toUpperCase()
    : "U";

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("avatar", file);

      await uploadAvatar(formData);

      toast.success("Avatar updated successfully.");

      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to upload avatar."
      );
    } finally {
      setLoading(false);

      e.target.value = "";
    }
  };

  return (
    <div className="relative h-24 w-24">

      <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white shadow-lg">

        {avatar ? (
          <Image
            src={avatar}
            alt={name}
            fill
            sizes="96px"
            className="object-cover"
            />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-blue-600 text-3xl font-bold text-white">
            {initial}
          </div>
        )}

      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={handleFileChange}
      />
      

      <button
        type="button"
        disabled={loading}
        onClick={() => inputRef.current?.click()}
        className="absolute bottom-0 right-0 rounded-full bg-blue-600 p-2 text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <Loader2
            size={18}
            className="animate-spin"
          />
        ) : (
          <Camera size={18} />
        )}
      </button>

    </div>
  );
}