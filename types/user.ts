export type User = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  avatar: string | null;
  address: string | null;
  role: "admin" | "user";
  bookingCount: number;
  created_at: string;
};