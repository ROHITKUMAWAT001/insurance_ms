"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Breadcrumbs } from "./Breadcrumbs";

export function DashboardShell({
  user,
  notifications,
  children,
  badgeCounts,
}: {
  user: { name: string; role: string };
  notifications: { id: string; title: string; message: string; read: boolean }[];
  children: React.ReactNode;
  badgeCounts?: Record<string, number>;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-sand-100/60">
      <Sidebar role={user.role} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} badgeCounts={badgeCounts} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar name={user.name} role={user.role} onOpenMobile={() => setMobileOpen(true)} notifications={notifications} />
        <main id="main-content" className="flex-1 px-5 sm:px-8 py-8 max-w-[1400px] w-full mx-auto">
          <Breadcrumbs />
          {children}
        </main>
      </div>
    </div>
  );
}
