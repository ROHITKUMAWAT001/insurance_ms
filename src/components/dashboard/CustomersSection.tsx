"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Search, ShieldPlus, Users } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input, Select } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { initials, formatDate } from "@/lib/utils";
import { CreatePolicyModal } from "./CreatePolicyModal";

type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  createdAt: string;
  policiesAsCustomer: { id: string; status: string }[];
};

export function CustomersSection({ customers }: { customers: Customer[] }) {
  const [query, setQuery] = useState("");
  const [registerOpen, setRegisterOpen] = useState(false);
  const [policyModalCustomer, setPolicyModalCustomer] = useState<Customer | null>(null);
  const router = useRouter();

  const filtered = customers.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-coral focus:ring-2 focus:ring-coral/15"
          />
        </div>
        <Button onClick={() => setRegisterOpen(true)}>
          <Plus className="h-4 w-4" /> Register customer
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No customers found" description="Try a different search, or register a new customer." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((c) => (
            <div key={c.id} className="rounded-2xl border border-ink/[0.06] bg-paper p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 rounded-full bg-gradient-to-br from-coral to-gold items-center justify-center text-white text-sm font-semibold shrink-0">
                  {initials(c.name)}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink truncate">{c.name}</p>
                  <p className="text-xs text-stone-500 truncate">{c.email}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-stone-500">
                <span>{c.policiesAsCustomer.length} polic{c.policiesAsCustomer.length === 1 ? "y" : "ies"}</span>
                <span>Joined {formatDate(c.createdAt)}</span>
              </div>
              <Button size="sm" variant="outline" onClick={() => setPolicyModalCustomer(c)}>
                <ShieldPlus className="h-4 w-4" /> Create policy
              </Button>
            </div>
          ))}
        </div>
      )}

      <RegisterCustomerModal open={registerOpen} onClose={() => setRegisterOpen(false)} onSuccess={() => { setRegisterOpen(false); router.refresh(); }} />
      {policyModalCustomer && (
        <CreatePolicyModal
          open={!!policyModalCustomer}
          onClose={() => setPolicyModalCustomer(null)}
          customer={policyModalCustomer}
          onSuccess={() => { setPolicyModalCustomer(null); router.refresh(); }}
        />
      )}
    </div>
  );
}

function RegisterCustomerModal({ open, onClose, onSuccess }: { open: boolean; onClose: () => void; onSuccess: () => void }) {
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", dob: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to register customer");
        setLoading(false);
        return;
      }
      push("success", `${form.name} has been registered. Temp password: ${data.tempPassword}`);
      setForm({ name: "", email: "", phone: "", address: "", dob: "" });
      onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title="Register a new customer">
      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input label="Email address" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <Input label="Date of birth" type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
        </div>
        <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <Button type="submit" disabled={loading} className="self-start">
          <ButtonSpinnerLabel loading={loading}>{loading ? "Registering" : "Register customer"}</ButtonSpinnerLabel>
        </Button>
      </form>
    </Modal>
  );
}
