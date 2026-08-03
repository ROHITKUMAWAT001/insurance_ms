import { getSession } from "@/lib/auth";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return (
    <>
      <Navbar user={session ? { name: session.name, role: session.role } : null} />
      <main id="main-content" className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
