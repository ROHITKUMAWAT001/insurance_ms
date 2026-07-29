"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShieldCheck,
  FileText,
  Landmark,
  FolderOpen,
  User,
  Users,
  Users2,
  BarChart3,
  ClipboardList,
  Settings,
  LogOut,
  ShieldHalf,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

type NavItem = { href: string; label: string; icon: any };

const NAV_BY_ROLE: Record<string, NavItem[]> = {
  CUSTOMER: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/policies", label: "My Policies", icon: ShieldCheck },
    { href: "/dashboard/claims", label: "Claims", icon: FileText },
    { href: "/dashboard/payments", label: "Payments", icon: Landmark },
    { href: "/dashboard/documents", label: "Documents", icon: FolderOpen },
    { href: "/dashboard/profile", label: "Profile", icon: User },
  ],
  AGENT: [
    { href: "/agent", label: "Overview", icon: LayoutDashboard },
    { href: "/agent/customers", label: "Customers", icon: Users },
    { href: "/agent/policies", label: "Policies", icon: ShieldCheck },
    { href: "/agent/claims", label: "Claims Review", icon: FileText },
    { href: "/agent/profile", label: "Profile", icon: User },
  ],
  ADMIN: [
    { href: "/admin", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/employees", label: "Employees", icon: Users2 },
    { href: "/admin/customers", label: "Customers", icon: Users },
    { href: "/admin/policies", label: "Policies", icon: ShieldCheck },
    { href: "/admin/claims", label: "Claims", icon: FileText },
    { href: "/admin/contact-messages", label: "Messages", icon: FileText },
    { href: "/admin/audit-logs", label: "Audit Logs", icon: ClipboardList },
    { href: "/admin/reports", label: "Reports", icon: BarChart3 },
    { href: "/admin/profile", label: "Profile", icon: User },
  ],
};

export function Sidebar({
  role,
  mobileOpen,
  onCloseMobile,
  badgeCounts,
}: {
  role: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  badgeCounts?: Record<string, number>;
}) {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const { push } = useToast();
  const items = NAV_BY_ROLE[role] || NAV_BY_ROLE.CUSTOMER;

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    push("info", "You've been logged out.");
    router.push("/");
    router.refresh();
  }

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white">
            <ShieldHalf className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold text-cream">Coverly</span>
        </Link>
        <button onClick={onCloseMobile} className="lg:hidden text-cream/70" aria-label="Close navigation menu">
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 flex flex-col gap-1 px-3 mt-2">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && item.href !== "/agent" && item.href !== "/admin" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-[15px] font-medium",
                active ? "bg-coral text-white" : "text-cream/70 hover:bg-cream/10 hover:text-cream"
              )}
            >
              <item.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              <span className="flex-1">{item.label}</span>
              {badgeCounts?.[item.href] ? (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-coral px-1.5 text-[11px] font-bold text-white">
                  {badgeCounts[item.href]}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="px-3 pb-6 flex flex-col gap-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-[15px] font-medium text-cream/70 hover:bg-cream/10 hover:text-cream"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Log out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-navy sticky top-0 h-screen">
        {content}
      </aside>

      {/* Mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={onCloseMobile} />
          <aside className="absolute left-0 top-0 h-full w-72 bg-navy">{content}</aside>
        </div>
      )}
    </>
  );
}
