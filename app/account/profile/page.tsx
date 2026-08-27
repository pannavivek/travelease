import { getProfile } from "@/lib/account/getProfile";
import ProfileForm from "@/components/account/ProfileForm";

export default async function ProfilePage() {
  const { profile, email } = await getProfile();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          My Profile
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your personal information.
        </p>
      </div>

      <ProfileForm
        profile={profile}
        email={email}
      />
    </div>
  );
}