"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Plus, Upload, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { useRouter } from "next/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

type Policy = { id: string; policyNumber: string; policyType: string; title: string; status: string };
type Claim = {
  id: string;
  claimNumber: string;
  claimAmount: number;
  reason: string;
  status: string;
  submissionDate: string;
  policy: { policyNumber: string; policyType: string; title: string };
};

export function ClaimsSection({ claims, activePolicies }: { claims: Claim[]; activePolicies: Policy[] }) {
  const [open, setOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const router = useRouter();

  const filtered = claims.filter((c) => statusFilter === "ALL" || c.status === statusFilter);
  const statuses = ["ALL", "PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                statusFilter === s ? "bg-navy text-cream" : "bg-white border border-ink/10 text-stone-600 hover:bg-ink/5"
              }`}
            >
              {s === "ALL" ? "All" : s.replace("_", " ")}
            </button>
          ))}
        </div>
        <Button onClick={() => setOpen(true)} disabled={activePolicies.length === 0}>
          <Plus className="h-4 w-4" /> New claim
        </Button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No claims found"
          description={activePolicies.length === 0 ? "You need an active policy before you can file a claim." : "Try a different filter, or submit a new claim."}
        />
      ) : (
        <div className="grid gap-3">
          {filtered.map((claim) => (
            <Link key={claim.id} href={`/dashboard/claims/${claim.id}`} className="rounded-2xl border border-ink/[0.06] bg-paper p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:border-coral/30 transition">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="font-semibold text-ink">{claim.claimNumber}</p>
                  <StatusBadge status={claim.status} />
                </div>
                <p className="text-sm text-stone-600">{claim.reason}</p>
                <p className="text-xs text-stone-500 mt-1">
                  {POLICY_TYPE_LABELS[claim.policy.policyType]} · {claim.policy.policyNumber} · Filed {formatDate(claim.submissionDate)}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs text-stone-500">Claim amount</p>
                <p className="font-display text-lg font-semibold text-ink">{formatCurrency(claim.claimAmount)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}

      <NewClaimModal
        open={open}
        onClose={() => setOpen(false)}
        policies={activePolicies}
        onSuccess={() => {
          setOpen(false);
          router.refresh();
        }}
      />
    </div>
  );
}

function NewClaimModal({
  open,
  onClose,
  policies,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  policies: Policy[];
  onSuccess: () => void;
}) {
  const { push } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ policyId: "", claimAmount: "", reason: "", description: "" });
  const [files, setFiles] = useState<string[]>([]);

  function reset() {
    setStep(1);
    setForm({ policyId: "", claimAmount: "", reason: "", description: "" });
    setFiles([]);
    setError("");
  }

  function handleClose() {
    reset();
    onClose();
  }

  function handleFileAdd(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFiles((f) => [...f, ...Array.from(e.target.files!).map((file) => file.name)]);
    }
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/claims", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          policyId: form.policyId,
          claimAmount: Number(form.claimAmount),
          reason: form.reason,
          description: form.description,
          documentNames: files,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit claim");
        setLoading(false);
        return;
      }
      push("success", `Claim ${data.claim.claimNumber} submitted successfully!`);
      reset();
      onSuccess();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Modal open={open} onClose={handleClose} title="Submit a new claim" maxWidth="max-w-xl">
      {/* Stepper */}
      <div className="flex items-center gap-2 mb-7">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                step >= s ? "bg-coral text-white" : "bg-sand-200 text-stone-500"
              }`}
            >
              {s}
            </div>
            {s < 3 && <div className={`h-0.5 flex-1 mx-2 ${step > s ? "bg-coral" : "bg-sand-200"}`} />}
          </div>
        ))}
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">
          {error}
        </div>
      )}

      {step === 1 && (
        <div className="flex flex-col gap-5">
          <Select
            label="Select policy"
            required
            value={form.policyId}
            onChange={(e) => setForm({ ...form, policyId: e.target.value })}
          >
            <option value="">Choose an active policy</option>
            {policies.map((p) => (
              <option key={p.id} value={p.id}>
                {p.policyNumber} — {POLICY_TYPE_LABELS[p.policyType]}
              </option>
            ))}
          </Select>
          <Input
            label="Claim amount (₹)"
            type="number"
            required
            placeholder="e.g. 25000"
            value={form.claimAmount}
            onChange={(e) => setForm({ ...form, claimAmount: e.target.value })}
          />
          <div className="flex justify-end">
            <Button onClick={() => setStep(2)} disabled={!form.policyId || !form.claimAmount}>
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5">
          <Input
            label="Reason for claim"
            required
            placeholder="e.g. Hospitalisation due to viral fever"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
          />
          <Textarea
            label="Additional details"
            placeholder="Share more context that will help the reviewing agent…"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div>
            <label className="text-sm font-semibold text-ink/80 mb-1.5 block">Supporting documents</label>
            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-ink/15 bg-sand-100/60 py-8 cursor-pointer hover:border-coral/40 transition">
              <Upload className="h-6 w-6 text-stone-500" />
              <span className="text-sm text-stone-600 font-medium">Click to upload or drag files here</span>
              <span className="text-xs text-stone-400">PDF, JPG, PNG up to 10MB</span>
              <input type="file" multiple className="hidden" onChange={handleFileAdd} />
            </label>
            {files.length > 0 && (
              <div className="flex flex-col gap-2 mt-3">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-sand-100 px-3 py-2 text-sm">
                    <span className="truncate">{f}</span>
                    <button onClick={() => setFiles((files) => files.filter((_, idx) => idx !== i))}>
                      <X className="h-4 w-4 text-stone-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)} disabled={!form.reason}>Review</Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl bg-sand-100 p-5 flex flex-col gap-3">
            <ReviewRow label="Policy" value={policies.find((p) => p.id === form.policyId)?.policyNumber || ""} />
            <ReviewRow label="Claim amount" value={formatCurrency(Number(form.claimAmount) || 0)} />
            <ReviewRow label="Reason" value={form.reason} />
            <ReviewRow label="Documents" value={`${files.length} file(s) attached`} />
          </div>
          <div className="flex justify-between">
            <Button variant="ghost" onClick={() => setStep(2)}>Back</Button>
            <Button onClick={handleSubmit} disabled={loading}>
              <ButtonSpinnerLabel loading={loading}>{loading ? "Submitting" : "Submit claim"}</ButtonSpinnerLabel>
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-stone-500">{label}</span>
      <span className="text-sm font-semibold text-ink text-right">{value}</span>
    </div>
  );
}
