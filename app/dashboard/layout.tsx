import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import { requireAdmin } from "@/lib/auth/requireAdmin";

 export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
  <div className="flex min-h-screen bg-gray-100">
    <Sidebar />

    <div className="flex-1 flex flex-col">
      <Header />

      <main className="flex-1 p-6">
        {children}
      </main>
    </div>
  </div>
);
}