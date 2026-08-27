type Props = {
  status: string;
};

export default function BookingStatusBadge({
  status,
}: Props) {
  const styles = {
    pending:
      "border-yellow-200 bg-yellow-100 text-yellow-800",

    confirmed:
      "border-green-200 bg-green-100 text-green-800",

    completed:
      "border-blue-200 bg-blue-100 text-blue-800",

    cancelled:
      "border-red-200 bg-red-100 text-red-800",
  };

  const key = status.toLowerCase() as keyof typeof styles;

  const label =
    status.charAt(0).toUpperCase() +
    status.slice(1).toLowerCase();

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${
        styles[key] ?? "border-gray-200 bg-gray-100 text-gray-800"
      }`}
    >
      {label}
    </span>
  );
}