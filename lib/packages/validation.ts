export type PackageFormData = {
  title: string;
  location: string;
  duration: string;
  price: string;
  description: string;
};

export function validatePackage(data: PackageFormData): string | null {
  if (!data.title.trim()) return "Package title is required.";

  if (!data.location.trim()) return "Location is required.";

  if (!data.duration.trim()) return "Duration is required.";

  if (!data.price.trim()) return "Price is required.";

  if (Number(data.price) <= 0)
    return "Price must be greater than zero.";

  if (!data.description.trim())
    return "Description is required.";

  return null;
}