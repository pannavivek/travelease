type ReviewStatusBadgeProps = {
  status: "pending" | "approved";
};

export default function ReviewStatusBadge({
  status,
}: ReviewStatusBadgeProps) {
  const styles =
    status === "approved"
      ? "bg-green-100 text-green-700"
      : "bg-yellow-100 text-yellow-700";

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${styles}`}
    >
      {status}
    </span>
  );
}