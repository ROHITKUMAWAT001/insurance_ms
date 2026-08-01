"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const LABEL_MAP: Record<string, string> = {
  dashboard: "Dashboard",
  agent: "Dashboard",
  admin: "Dashboard",
  policies: "Policies",
  claims: "Claims",
  payments: "Payments",
  documents: "Documents",
  notifications: "Notifications",
  profile: "Profile",
  settings: "Settings",
  customers: "Customers",
  employees: "Employees",
  "contact-messages": "Messages",
  reports: "Reports",
  search: "Search",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex items-center gap-1.5 text-xs text-stone-500">
        <li>
          <Link href={`/${segments[0]}`} className="hover:text-coral transition flex items-center gap-1">
            <Home className="h-3.5 w-3.5" />
          </Link>
        </li>
        {segments.slice(1).map((seg, i) => {
          const href = "/" + segments.slice(0, i + 2).join("/");
          const isLast = i === segments.length - 2;
          const label = LABEL_MAP[seg] || seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
          return (
            <li key={href} className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" />
              {isLast ? (
                <span className="text-ink font-medium">{label}</span>
              ) : (
                <Link href={href} className="hover:text-coral transition">{label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
