export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export type Booking = {
  id: string;

  travel_date: string;

  adults: number;

  children: number;

  child_free: number;

  child_half: number;

  total_price: number;

  status: BookingStatus;

  notes: string | null;

  created_at: string;

  profile: {
    id: string;
    name: string;
  } | null;

  package: {
    id: string;
    title: string;
    slug: string;
    image?: string | null;
    price: number;

    location?: string | null;
    duration?: string | null;
    description?: string | null;

    featured?: boolean;
    created_at?: string;
  } | null;
};

export type RecentBooking = {
  id: string;
  travel_date: string;
  status: BookingStatus;
  total_price: number;
  created_at: string;

  package: {
    id: string;
    title: string;
    slug: string;
    image: string | null;
  } | null;
};