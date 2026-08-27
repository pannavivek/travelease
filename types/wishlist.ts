import type { Package } from "./package";

export interface Wishlist {
  id: string;
  user_id: string;
  package_id: string;
  created_at: string;

  package: Package | null;
}

export interface WishlistItem {
  id: string;
  created_at: string;

  package: Package;
}