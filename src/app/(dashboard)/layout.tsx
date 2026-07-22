import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default async function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");

  const [notifications, pendingClaims, unreadNotifs] = await Promise.all([
    prisma.notification.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.claim.count({ where: { status: "PENDING", policy: session.role === "CUSTOMER" ? { customerId: session.userId } : undefined } }),
    prisma.notification.count({ where: { userId: session.userId, read: false } }),
  ]);

  const badgeCounts: Record<string, number> = {};
  if (session.role === "ADMIN" || session.role === "AGENT") {
    badgeCounts["/admin/claims"] = pendingClaims;
    badgeCounts["/agent/claims"] = pendingClaims;
  }

  return (
    <DashboardShell
      user={{ name: session.name, role: session.role }}
      notifications={notifications.map((n) => ({ id: n.id, title: n.title, message: n.message, read: n.read }))}
      badgeCounts={badgeCounts}
    >
      {children}
    </DashboardShell>
  );
}
