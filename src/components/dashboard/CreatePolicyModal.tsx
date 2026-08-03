"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";
import { PLAN_PRESETS, POLICY_TYPE_LABELS, POLICY_TYPES } from "@/lib/constants";

export function CreatePolicyModal({
  open,
  onClose,
  customer,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  customer: { id: string; name: string };
  onSuccess: () => void;
}) {
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const today = new Date();
  const nextYear = new Date(today);
  nextYear.setFullYear(nextYear.getFullYear() + 1);

  const [form, setForm] = useState({
    policyType: "HEALTH",
    title: PLAN_PRESETS.HEALTH.blurb,
    premiumAmount: String(PLAN_PRESETS.HEALTH.basePremium),
    coverageAmount: String(PLAN_PRESETS.HEALTH.baseCoverage),
    startDate: today.toISOString().split("T")[0],
    endDate: nextYear.toISOString().split("T")[0],
    description: "",
  });

  function handleTypeChange(type: string) {
    const preset = PLAN_PRESETS[type as keyof typeof PLAN_PRESETS];
    setForm((f) => ({
      ...f,
      policyType: type,
      title: `${POLICY_TYPE_LABELS[type]}`,
      premiumAmount: String(preset.basePremium),
      coverageAmount: String(preset.baseCoverage),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/policies/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerId: customer.id,
          policyType: form.policyType,
          title: form.title,
          description: form.description,
          premiumAmount: Number(form.premiumAmount),
          coverageAmount: Number(form.coverageAmount),
          startDate: form.startDate,
          endDate: form.endDate,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create policy");
        setLoading(false);
        return;
      }
      push("success", `Policy ${data.policy.policyNumber} created for ${customer.name}`);
      onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={onClose} title={`Create policy for ${customer.name}`} maxWidth="max-w-xl">
      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">{error}</div>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Select label="Policy type" required value={form.policyType} onChange={(e) => handleTypeChange(e.target.value)}>
          {POLICY_TYPES.map((t) => (
            <option key={t} value={t}>{POLICY_TYPE_LABELS[t]}</option>
          ))}
        </Select>
        <Input label="Policy title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Annual premium (₹)" type="number" required value={form.premiumAmount} onChange={(e) => setForm({ ...form, premiumAmount: e.target.value })} />
          <Input label="Coverage amount (₹)" type="number" required value={form.coverageAmount} onChange={(e) => setForm({ ...form, coverageAmount: e.target.value })} />
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Start date" type="date" required value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
          <Input label="End date" type="date" required value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
        </div>
        <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Optional notes about this policy..." />
        <Button type="submit" disabled={loading} className="self-start">
          <ButtonSpinnerLabel loading={loading}>{loading ? "Creating" : "Create policy"}</ButtonSpinnerLabel>
        </Button>
      </form>
    </Modal>
  );
}
