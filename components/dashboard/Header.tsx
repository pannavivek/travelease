import LogoutButton from "@/components/common/LogoutButton";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b bg-white px-6">
      <h1 className="text-xl font-bold tracking-tight">
        Admin Dashboard
      </h1>

      <LogoutButton />
    </header>
  );
}