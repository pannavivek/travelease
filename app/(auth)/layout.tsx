import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

type AuthLayoutProps = {
  children: React.ReactNode;
};

export default function AuthLayout({
  children,
}: AuthLayoutProps) {
  return (
    <>
      <Header />

      <main className="min-h-[70vh]">
        {children}
      </main>

      <Footer />
    </>
  );
}