import { notFound } from "next/navigation";
import { getBookingById } from "@/lib/bookings/getBookingById";
import BookingDetails from "@/components/public/booking/BookingDetails";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookingDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const booking = await getBookingById(id);

  if (!booking) {
    notFound();
  }

  return <BookingDetails booking={booking} />;
}