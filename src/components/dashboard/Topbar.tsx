"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Bell, LogOut, Menu, Search, User } from "lucide-react";
import { initials } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";


export function Topbar({
  name,
  role,
  onOpenMobile,
  notifications = [],
}: {
  name: string;
  role: string;
  onOpenMobile: () => void;
  notifications?: { id: string; title: string; message: string; read: boolean }[];
}) {
  const router = useRouter();
  const { push } = useToast();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const unread = notifications.filter((n) => !n.read).length;

  const roleLabel: Record<string, string> = {
    ADMIN: "Administrator",
    AGENT: "Insurance Agent",
    CUSTOMER: "Customer",
  };

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchRef.current?.value.trim();
    if (q) {
      const base = role === "ADMIN" ? "/admin" : role === "AGENT" ? "/agent" : "/dashboard";
      router.push(`${base}/search?q=${encodeURIComponent(q)}`);
    }
  }

  function handleMarkRead(id: string) {
    fetch(`/api/notifications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: true }),
    }).then(() => router.refresh());
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-ink/[0.06] bg-cream/90 backdrop-blur-md px-5 sm:px-8 py-4">
      <div className="flex items-center gap-3">
        <button onClick={onOpenMobile} className="lg:hidden text-ink" aria-label="Open navigation menu">
          <Menu className="h-6 w-6" />
        </button>
        <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-2 rounded-full bg-white border border-ink/10 px-4 py-2 w-72">
          <Search className="h-4 w-4 text-stone-500" />
          <input
            ref={searchRef}
            placeholder="Search policies..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-stone-400"
          />
        </form>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifs((s) => !s);
              setShowProfile(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white border border-ink/10 text-ink hover:bg-ink/5"
            aria-label={`Notifications (${unread} unread)`}
          >
            <Bell className="h-4.5 w-4.5" />
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-coral text-[10px] font-bold text-white">
                {unread}
              </span>
            )}
          </button>
          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-ink/[0.06] bg-paper shadow-xl p-2">
              <p className="px-3 py-2 text-xs font-semibold text-stone-500 uppercase tracking-wide">Notifications</p>
              <div className="max-h-72 overflow-y-auto flex flex-col gap-1">
                {notifications.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-stone-500">You're all caught up!</p>
                )}
                {notifications.slice(0, 6).map((n) => (
                  <div
                    key={n.id}
                    onClick={() => !n.read && handleMarkRead(n.id)}
                    className={`rounded-xl px-3 py-2.5 cursor-pointer ${!n.read ? "bg-coral-light/40 hover:bg-coral-light/60" : "hover:bg-sand-100"}`}
                  >
                    <p className="text-sm font-semibold text-ink">{n.title}</p>
                    <p className="text-xs text-stone-500 mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
              <Link
                href={role === "ADMIN" ? "/admin/notifications" : role === "AGENT" ? "/agent/notifications" : "/dashboard/notifications"}
                className="block mt-1 rounded-xl px-3 py-2 text-center text-xs font-semibold text-coral hover:bg-coral-light/40"
                onClick={() => setShowNotifs(false)}
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            onClick={() => {
              setShowProfile((s) => !s);
              setShowNotifs(false);
            }}
            className="flex items-center gap-2.5 rounded-full pl-1.5 pr-3 py-1.5 bg-white border border-ink/10 hover:bg-ink/5"
            aria-label="Profile menu"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-coral to-gold text-white text-xs font-semibold">
              {initials(name)}
            </span>
            <span className="hidden sm:block text-left">
              <span className="block text-sm font-semibold text-ink leading-tight">{name.split(" ")[0]}</span>
              <span className="block text-[11px] text-stone-500 leading-tight">{roleLabel[role]}</span>
            </span>
          </button>
          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-ink/[0.06] bg-paper shadow-xl p-2 z-40">
              <Link
                href={role === "ADMIN" ? "/admin/settings" : role === "AGENT" ? "/agent/settings" : "/dashboard/settings"}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ink hover:bg-ink/5"
                onClick={() => setShowProfile(false)}
              >
                <User className="h-4 w-4 text-stone-500" />
                View Profile
              </Link>
              <button
                onClick={async () => {
                  await fetch("/api/auth/logout", { method: "POST" });
                  router.push("/login");
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-coral hover:bg-coral-light/40"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
