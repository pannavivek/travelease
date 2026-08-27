"use client";

import Image from "next/image";
import { ChangeEvent } from "react";
import { toast } from "sonner";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

type PackageImageProps = {
  preview: string | null;
  onImageChange: (file: File | null) => void;
  onRemoveImage: () => void;
};

export default function PackageImage({
  preview,
  onImageChange,
  onRemoveImage,
}: PackageImageProps) {


  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0] ?? null;

  if (!file) {
    onImageChange(null);
    return;
  }

  // File Type Validation
  if (!ALLOWED_TYPES.includes(file.type)) {
    toast.error("Only JPG, JPEG, PNG and WEBP images are allowed.");

    e.target.value = "";
    return;
  }

  // File Size Validation
  if (file.size > MAX_FILE_SIZE) {
    toast.error("Maximum image size is 2 MB.");

    e.target.value = "";
    return;
  }

  onImageChange(file);
};
  

  return (
    <div className="space-y-3">
      <label className="block font-medium">
        Package Image
      </label>

      <input
        type="file"
        accept=".jpg,.jpeg,.png,.webp"
        onChange={handleChange}
        className="block w-full rounded-lg border p-2"
      />

      {preview && (
        <div>
           <button
            type="button"
            onClick={onRemoveImage}
            className="mt-3 rounded bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
          >
            Remove Image
          </button>

          <div className="relative h-64 w-full overflow-hidden rounded-lg border">
         
              <Image
                src={preview}
                alt="Package Preview"
                fill
                className="object-cover"
              />

              
            </div>
          </div>
        
              
      )}
    </div>
  );
}