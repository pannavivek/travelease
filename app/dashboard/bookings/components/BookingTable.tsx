import BookingStatusSelect from "./BookingStatusSelect";
import type { Booking } from "@/types/booking";

type BookingTableProps = {
  bookings: Booking[];
};

export default function BookingTable({
  bookings,
}: BookingTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-lg border p-8 text-center">
        No bookings found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="min-w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-3 text-left">Customer</th>
            <th className="px-4 py-3 text-left">Package</th>
            <th className="px-4 py-3 text-left">Travel Date</th>
            <th className="px-4 py-3 text-left">Guests</th>
            <th className="px-4 py-3 text-left">Total</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => {
            const totalGuests =
              booking.adults +
              booking.child_free +
              booking.child_half;

            return (
              <tr key={booking.id} className="border-t">
                <td className="px-4 py-3">
                  {booking.profile?.name ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {booking.package?.title ?? "-"}
                </td>

                <td className="px-4 py-3">
                  {booking.travel_date}
                </td>

                <td className="px-4 py-3">
                  <div>{totalGuests} Guests</div>

                  <div className="text-xs text-gray-500">
                    👨 Adults: {booking.adults}
                    {" | "}
                    🟢 Free: {booking.child_free}
                    {" | "}
                    🟡 Half: {booking.child_half}
                  </div>
                </td>

                <td className="px-4 py-3 font-medium">
                  ₹
                  {new Intl.NumberFormat("en-IN").format(
                    booking.total_price
                  )}
                </td>

                <td className="px-4 py-3">
                  <BookingStatusSelect
                    bookingId={booking.id}
                    status={booking.status}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}