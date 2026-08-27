export type ReviewStatus =
  | "pending"
  | "approved";

export type Review = {
  id: string;
  booking_id: string;
  package_id: string;
  user_id: string;

  rating: number;
  review: string;

  status: ReviewStatus;

  created_at: string;
  updated_at: string;
};

export type CreateReviewInput = {
  booking_id: string;
  package_id: string;
  rating: number;
  review: string;
};