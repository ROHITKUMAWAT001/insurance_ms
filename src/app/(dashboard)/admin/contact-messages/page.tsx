"use client";

import { useEffect, useState } from "react";
import { Mail, CheckCircle, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  async function loadMessages() {
    try {
      const res = await fetch("/api/contact");
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
      }
    } catch {
      push("error", "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadMessages() }, []);

  async function toggleRead(id: string, current: boolean) {
    const res = await fetch(`/api/contact/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !current }),
    });
    if (res.ok) loadMessages();
  }

  async function deleteMessage(id: string) {
    const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
    if (res.ok) {
      push("success", "Message deleted");
      loadMessages();
    }
  }

  const unread = messages.filter((m) => !m.read);
  const read = messages.filter((m) => m.read);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Contact Messages</h1>
        <p className="text-stone-600 mt-1">Messages submitted through the contact form ({messages.length} total, {unread.length} unread).</p>
      </div>

      <Card className="p-6">
        {loading ? (
          <div className="flex items-center justify-center py-12 text-stone-500">Loading messages...</div>
        ) : messages.length === 0 ? (
          <EmptyState icon={Mail} title="No messages yet" description="Contact form submissions will appear here." />
        ) : (
          <div className="flex flex-col gap-4">
            {unread.map((m) => <MessageCard key={m.id} message={m} onToggleRead={toggleRead} onDelete={deleteMessage} />)}
            {read.map((m) => <MessageCard key={m.id} message={m} onToggleRead={toggleRead} onDelete={deleteMessage} />)}
          </div>
        )}
      </Card>
    </div>
  );
}

function MessageCard({ message, onToggleRead, onDelete }: { message: Message; onToggleRead: (id: string, read: boolean) => void; onDelete: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`rounded-2xl border ${!message.read ? "border-coral/20 bg-coral-light/20" : "border-ink/[0.06]"} p-5`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <p className="font-semibold text-ink">{message.name}</p>
            {!message.read && <span className="rounded-full bg-coral h-2 w-2" />}
          </div>
          <p className="text-sm text-stone-600">{message.subject}</p>
          <p className="text-xs text-stone-500 mt-1">{message.email} · {formatDate(message.createdAt)}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button size="sm" variant="ghost" onClick={() => onToggleRead(message.id, message.read)} aria-label={message.read ? "Mark as unread" : "Mark as read"}>
            <CheckCircle className={`h-4 w-4 ${message.read ? "text-stone-400" : "text-coral"}`} />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => onDelete(message.id)} aria-label="Delete message">
            <Trash2 className="h-4 w-4 text-danger" />
          </Button>
        </div>
      </div>
      <button onClick={() => setExpanded(!expanded)} className="mt-2 text-xs font-semibold text-coral">
        {expanded ? "Hide details" : "Read full message"}
      </button>
      {expanded && (
        <p className="text-sm text-stone-600 mt-3 leading-relaxed whitespace-pre-wrap border-t border-ink/[0.06] pt-3">
          {message.message}
        </p>
      )}
    </div>
  );
}
