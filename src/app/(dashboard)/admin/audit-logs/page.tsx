import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatDate } from "@/lib/utils";
import { ClipboardList } from "lucide-react";

export default async function AuditLogsPage() {
  const logs = await prisma.auditLog.findMany({
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const ACTION_BADGES: Record<string, string> = {
    CREATE: "bg-success/20 text-success",
    UPDATE: "bg-coral-light/40 text-coral-dark",
    DELETE: "bg-danger-bg text-danger",
    LOGIN: "bg-sand-200 text-stone-700",
    LOGOUT: "bg-sand-200 text-stone-700",
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Audit Logs</h1>
        <p className="text-stone-600 mt-1">Track all administrative actions across the platform (last 100 entries).</p>
      </div>

      <Card className="overflow-hidden">
        {logs.length === 0 ? (
          <div className="p-8">
            <EmptyState icon={ClipboardList} title="No audit logs" description="Actions will be logged here as they occur." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-stone-500 uppercase tracking-wide bg-sand-100">
                  <th className="py-3.5 px-5 font-semibold">Time</th>
                  <th className="py-3.5 px-5 font-semibold">User</th>
                  <th className="py-3.5 px-5 font-semibold">Action</th>
                  <th className="py-3.5 px-5 font-semibold">Entity</th>
                  <th className="py-3.5 px-5 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-t border-ink/[0.04]">
                    <td className="py-4 px-5 text-stone-600 whitespace-nowrap">{formatDate(log.createdAt)}</td>
                    <td className="py-4 px-5 font-semibold text-ink">{log.user?.name || "System"}</td>
                    <td className="py-4 px-5">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${ACTION_BADGES[log.action] || "bg-sand-200 text-stone-700"}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-stone-600">{log.entity}{log.entityId ? ` #${log.entityId.slice(0, 8)}` : ""}</td>
                    <td className="py-4 px-5 text-stone-500 max-w-xs truncate">{log.details || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
