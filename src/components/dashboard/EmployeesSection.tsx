"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, Users2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/Badge";
import { useToast } from "@/components/ui/Toast";
import { initials, formatDate } from "@/lib/utils";

type Employee = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  createdAt: string;
  _count?: { policiesAsAgent: number };
};

export function EmployeesSection({ employees }: { employees: Employee[] }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const filtered = employees.filter(
    (e) => e.name.toLowerCase().includes(query.toLowerCase()) || e.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search employees..."
            className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-coral focus:ring-2 focus:ring-coral/15"
          />
        </div>
        <Button onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Add employee
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users2} title="No employees found" />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((e) => (
            <div key={e.id} className="rounded-2xl border border-ink/[0.06] bg-paper p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 rounded-full bg-gradient-to-br from-navy to-stone-700 items-center justify-center text-white text-sm font-semibold shrink-0">
                  {initials(e.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink truncate">{e.name}</p>
                  <p className="text-xs text-stone-500 truncate">{e.email}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge tone={e.role === "ADMIN" ? "coral" : "info"}>{e.role}</Badge>
                <span className="text-xs text-stone-500">Joined {formatDate(e.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <AddEmployeeModal open={open} onClose={() => setOpen(false)} onSuccess={() => { setOpen(false); router.refresh(); }} />
    </div>
  );
}

function AddEmployeeModal({ open, onClose, onSuccess }: { open: boolean; onClose: () => void; onSuccess: () => void }) {
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", role: "AGENT", phone: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to add employee");
        setLoading(false);
        return;
      }
      push("success", `${form.name} added as ${form.role.toLowerCase()}. Temp password: ${data.tempPassword}`);
      setForm({ name: "", email: "", role: "AGENT", phone: "" });
      onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Add a new employee">
      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Email address" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Select label="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          <option value="AGENT">Insurance Agent</option>
          <option value="ADMIN">Administrator</option>
        </Select>
        <Button type="submit" disabled={loading} className="self-start">
          <ButtonSpinnerLabel loading={loading}>{loading ? "Adding" : "Add employee"}</ButtonSpinnerLabel>
        </Button>
      </form>
    </Modal>
  );
}
