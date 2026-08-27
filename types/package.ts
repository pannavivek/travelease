export type Package = {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  image: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type CreatePackageInput = Omit<
  Package,
  "id" | "created_at" | "updated_at"
>;