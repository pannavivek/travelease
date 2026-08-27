"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { createBooking } from "@/lib/bookings/actions/createBooking";

type BookingFormProps = {
  packageId: string;
  price: number;
};

export default function BookingForm({
  packageId,
  price,
}: BookingFormProps) {
  const router = useRouter();

  const [travelDate, setTravelDate] = useState("");

  const [adults, setAdults] = useState(1);

  const [childFree, setChildFree] = useState(0);

  const [childHalf, setChildHalf] = useState(0);

  const [notes, setNotes] = useState("");

  const [isPending, startTransition] = useTransition();

  // Price Calculation

  const adultPrice = adults * price;

  const childHalfPrice = childHalf * (price * 0.5);

  const totalPrice = adultPrice + childHalfPrice;

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!travelDate) {
      toast.error("Please select travel date.");
      return;
    }

    if (adults < 1) {
      toast.error("At least one adult is required.");
      return;
    }

    startTransition(async () => {
      try {
        const result = await createBooking({
          packageId,
          travelDate,
          adults,
          childFree,
          childHalf,
          notes,
        });

       if (!result.success && result.requiresLogin) {
          toast.info("Please login to continue.");

          const redirect = encodeURIComponent(window.location.pathname);

          router.push(`/login?redirect=${redirect}`);

          return;
        }

        toast.success("Booking created successfully!");

        setTravelDate("");

        setAdults(1);

        setChildFree(0);

        setChildHalf(0);

        setNotes("");
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      }
    });
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm mt-5 ">
      <h2 className="mb-6 text-2xl font-bold">
        Book This Package
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Travel Date */}

        <div>
          <label className="mb-2 block font-medium">
            Travel Date
          </label>

          <input
            type="date"
            value={travelDate}
            min={new Date().toISOString().split("T")[0]}
            onChange={(e) =>
              setTravelDate(e.target.value)
            }
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Adults */}

        <div>
          <label className="mb-2 block font-medium">
            Adults
          </label>

          <input
            type="number"
            min={1}
            value={adults}
            onChange={(e) =>
              setAdults(Number(e.target.value))
            }
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Child Free */}

        <div>
          <label className="mb-2 block font-medium">
            Children (0–5 Years) - FREE
          </label>

          <input
            type="number"
            min={0}
            value={childFree}
            onChange={(e) =>
              setChildFree(Number(e.target.value))
            }
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Child Half */}

        <div>
          <label className="mb-2 block font-medium">
            Children (5–14 Years) - 50%
          </label>

          <input
            type="number"
            min={0}
            value={childHalf}
            onChange={(e) =>
              setChildHalf(Number(e.target.value))
            }
            className="w-full rounded-lg border p-3"
          />
        </div>

        {/* Notes */}

        <div>
          <label className="mb-2 block font-medium">
            Notes
          </label>

          <textarea
            rows={4}
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
            className="w-full rounded-lg border p-3"
            placeholder="Any special requests..."
          />
        </div>

        {/* Booking Summary */}

        <div className="rounded-lg bg-gray-100 p-4 space-y-2">
          <div className="flex justify-between">
            <span>Adults</span>

            <span>
              ₹{adultPrice.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Children (0–5)</span>

            <span>FREE</span>
          </div>

          <div className="flex justify-between">
            <span>Children (5–14)</span>

            <span>
              ₹{childHalfPrice.toLocaleString()}
            </span>
          </div>

          <hr />

          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>

            <span>
              ₹{totalPrice.toLocaleString()}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isPending
            ? "Booking..."
            : "Book Now"}
        </button>
      </form>
    </div>
  );
}