import { ReactNode } from "react";
import { requireUser } from "@/lib/auth/requireUser";
import AccountSidebar from "@/components/account/AccountSidebar";
import AccountHeader from "@/components/account/AccountHeader";
import { getUserProfile } from "@/lib/account/getUserProfile";

type AccountLayoutProps = {
  children: ReactNode;
};

export default async function AccountLayout({
  children,
}: AccountLayoutProps) {
  await requireUser();

  const profile = await getUserProfile();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto flex max-w-7xl">
        <AccountSidebar name={profile.name} />

        <main className="flex-1">
          <AccountHeader />

          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}