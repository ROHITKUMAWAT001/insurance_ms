"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils";

type Notification = { id: string; title: string; message: string; read: boolean; type: string; createdAt: string };

export function NotificationsView({ basePath: _basePath }: { basePath: string }) {
  const { push } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  async function load() {
    try {
      const res = await fetch("/api/notifications");
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications.map((n: any) => ({ ...n, createdAt: n.createdAt })));
      }
    } catch {
      push("error", "Failed to load notifications");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load() }, []);

  async function markRead(ids: string[], read: boolean) {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids, read }),
    });
    setSelected(new Set());
    load();
  }

  async function deleteSelected() {
    await fetch("/api/notifications", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: Array.from(selected) }),
    });
    setSelected(new Set());
    push("success", "Notifications deleted");
    load();
  }

  function toggle(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Notifications</h1>
          <p className="text-stone-600 mt-1">All your notifications in one place.</p>
        </div>
        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <>
              <Button size="sm" variant="outline" onClick={() => markRead(Array.from(selected), true)}>
                <CheckCheck className="h-4 w-4" /> Mark read
              </Button>
              <Button size="sm" variant="outline" onClick={deleteSelected}>
                <Trash2 className="h-4 w-4 text-danger" /> Delete
              </Button>
            </>
          )}
          {notifications.some((n) => !n.read) && (
            <Button size="sm" variant="ghost" onClick={() => markRead(notifications.filter((n) => !n.read).map((n) => n.id), true)}>
              <CheckCheck className="h-4 w-4" /> Mark all read
            </Button>
          )}
        </div>
      </div>

      <Card className="p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-stone-500">Loading...</div>
        ) : notifications.length === 0 ? (
          <EmptyState icon={Bell} title="No notifications" description="You're all caught up!" />
        ) : (
          <div className="flex flex-col gap-2">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-4 rounded-2xl border p-4 ${!n.read ? "border-coral/20 bg-coral-light/20" : "border-ink/[0.06]"}`}
              >
                <input
                  type="checkbox"
                  checked={selected.has(n.id)}
                  onChange={() => toggle(n.id)}
                  className="mt-1 h-4 w-4 rounded border-ink/20 accent-coral"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm ${n.read ? "text-ink" : "font-semibold text-ink"}`}>{n.title}</p>
                    {!n.read && <span className="rounded-full bg-coral h-2 w-2 shrink-0" />}
                  </div>
                  <p className="text-xs text-stone-500 mt-0.5">{n.message}</p>
                  <p className="text-[11px] text-stone-400 mt-1">{formatDate(n.createdAt)}</p>
                </div>
                <button
                  onClick={() => markRead([n.id], !n.read)}
                  className="text-xs font-semibold text-coral shrink-0 mt-1"
                >
                  {n.read ? "Unread" : "Read"}
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
