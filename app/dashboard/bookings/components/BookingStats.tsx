type BookingStatsProps = {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
};

const cards = [
  {
    title: "Total",
    key: "total",
  },
  {
    title: "Pending",
    key: "pending",
  },
  {
    title: "Confirmed",
    key: "confirmed",
  },
  {
    title: "Completed",
    key: "completed",
  },
  {
    title: "Cancelled",
    key: "cancelled",
  },
] as const;

export default function BookingStats(props: BookingStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.key}
          className="rounded-xl border bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-gray-500">
            {card.title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {props[card.key]}
          </h2>
        </div>
      ))}
    </div>
  );
}