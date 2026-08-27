type UserInfoCardProps = {
  name: string;
  email: string;
  phone?: string | null;
};

export default function UserInfoCard({
  name,
  email,
  phone,
}: UserInfoCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-semibold">
        Account Information
      </h3>

      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-500">Name</p>
          <p>{name}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Email</p>
          <p>{email}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Phone</p>
          <p>{phone || "Not Added"}</p>
        </div>
      </div>
    </div>
  );
}