type WelcomeCardProps = {
  name: string;
};

export default function WelcomeCard({
  name,
}: WelcomeCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold">
        Welcome back, {name} 👋
      </h2>

      <p className="mt-2 text-gray-600">
        Manage your bookings, update your profile, and track your upcoming
        trips.
      </p>
    </div>
  );
}