import { getAccountInfo } from "@/lib/account/getAccountInfo";
import { Mail, Phone, MapPin, Shield, Calendar } from "lucide-react";

export default async function AccountInfoCard() {
  const account = await getAccountInfo();

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-xl font-semibold">
        Account Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="flex items-start gap-3">
          <Mail className="mt-1 h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-medium">{account.email}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="mt-1 h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-medium">
              {account.phone || "-"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Address</p>
            <p className="font-medium">
              {account.address || "-"}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Shield className="mt-1 h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-medium capitalize">
              {account.role}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar className="mt-1 h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">
              Member Since
            </p>
            <p className="font-medium">
              {account.created_at
                ? new Date(account.created_at).toLocaleDateString(
                    "en-GB",
                    {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    }
                  )
                : "-"}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}