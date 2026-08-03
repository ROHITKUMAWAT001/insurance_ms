"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ShieldHalf } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/policies", label: "Plans" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ user }: { user?: { name: string; role: string } | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/[0.06] bg-cream/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-cream">
            <ShieldHalf className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold text-ink">Coverly</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-ink/70 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <LinkButton href={dashboardPath(user.role)} variant="secondary" size="sm">
              Go to Dashboard
            </LinkButton>
          ) : (
            <>
              <LinkButton href="/login" variant="ghost" size="sm">
                Log in
              </LinkButton>
              <LinkButton href="/signup" variant="primary" size="sm">
                Get Covered
              </LinkButton>
            </>
          )}
        </div>

        <button
          className="lg:hidden rounded-full p-2 text-ink hover:bg-ink/5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-ink/[0.06] bg-cream px-5 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[15px] font-medium text-ink/80"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            {user ? (
              <LinkButton href={dashboardPath(user.role)} variant="secondary" size="sm">
                Go to Dashboard
              </LinkButton>
            ) : (
              <>
                <LinkButton href="/login" variant="outline" size="sm">
                  Log in
                </LinkButton>
                <LinkButton href="/signup" variant="primary" size="sm">
                  Get Covered
                </LinkButton>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function dashboardPath(role: string) {
  if (role === "ADMIN") return "/admin";
  if (role === "AGENT") return "/agent";
  return "/dashboard";
}
