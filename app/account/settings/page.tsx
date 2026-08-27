import AccountInfoCard from "@/components/account/AccountInfoCard";
import ChangePasswordForm from "@/components/account/ChangePasswordForm";

export default function SettingsPage() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold">
          Account Settings
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your account information and security.
        </p>
      </div>

      <AccountInfoCard />

      <ChangePasswordForm />

    </div>
  );
}