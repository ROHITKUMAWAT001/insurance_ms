"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, FileText, XCircle } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Input";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

type Claim = {
  id: string;
  claimNumber: string;
  claimAmount: number;
  reason: string;
  description: string | null;
  status: string;
  submissionDate: string;
  policy: { policyNumber: string; policyType: string; customer: { name: string; email: string } };
};

export function ClaimsReviewSection({ claims, basePath = "/admin" }: { claims: Claim[]; basePath?: string }) {
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [reviewClaim, setReviewClaim] = useState<Claim | null>(null);
  const [decision, setDecision] = useState<"APPROVED" | "REJECTED" | null>(null);
  const router = useRouter();

  const statuses = ["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED", "ALL"];
  const filtered = claims.filter((c) => statusFilter === "ALL" || c.status === statusFilter);

  return (
    <div className="flex flex-col gap-6">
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

      {filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No claims here" description="Nothing matches this filter right now." />
      ) : (
        <div className="grid gap-3">
          {filtered.map((claim) => (
            <div key={claim.id} className="rounded-2xl border border-ink/[0.06] bg-paper p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link href={`${basePath}/claims/${claim.id}`} className="flex-1 min-w-0 group">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="font-semibold text-ink group-hover:text-coral transition">{claim.claimNumber}</p>
                  <StatusBadge status={claim.status} />
                </div>
                <p className="text-sm text-stone-600">{claim.reason}</p>
                <p className="text-xs text-stone-500 mt-1">
                  {claim.policy.customer.name} · {POLICY_TYPE_LABELS[claim.policy.policyType]} · {claim.policy.policyNumber} · Filed {formatDate(claim.submissionDate)}
                </p>
              </Link>
              <div className="text-right shrink-0">
                <p className="text-xs text-stone-500">Amount</p>
                <p className="font-display text-lg font-semibold text-ink">{formatCurrency(claim.claimAmount)}</p>
              </div>
              {(claim.status === "PENDING" || claim.status === "UNDER_REVIEW") && (
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="outline" onClick={() => { setReviewClaim(claim); setDecision("REJECTED"); }}>
                    <XCircle className="h-4 w-4 text-danger" /> Reject
                  </Button>
                  <Button size="sm" onClick={() => { setReviewClaim(claim); setDecision("APPROVED"); }}>
                    <CheckCircle2 className="h-4 w-4" /> Approve
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ReviewModal
        claim={reviewClaim}
        decision={decision}
        onClose={() => { setReviewClaim(null); setDecision(null); }}
        onSuccess={() => { setReviewClaim(null); setDecision(null); router.refresh(); }}
      />
    </div>
  );
}

function ReviewModal({
  claim,
  decision,
  onClose,
  onSuccess,
}: {
  claim: Claim | null;
  decision: "APPROVED" | "REJECTED" | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { push } = useToast();
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    if (!claim || !decision) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/claims/${claim.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: decision, remarks }),
      });
      const data = await res.json();
      if (!res.ok) {
        push("error", data.error || "Failed to update claim");
        setLoading(false);
        return;
      }
      push(decision === "APPROVED" ? "success" : "info", `Claim ${claim.claimNumber} has been ${decision.toLowerCase()}.`);
      setRemarks("");
      onSuccess();
    } catch {
      push("error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={!!claim} onClose={onClose} title={decision === "APPROVED" ? "Approve claim" : "Reject claim"} maxWidth="max-w-md">
      {claim && (
        <div className="flex flex-col gap-5">
          <div className="rounded-2xl bg-sand-100 p-5">
            <p className="text-sm font-semibold text-ink">{claim.claimNumber}</p>
            <p className="text-sm text-stone-600 mt-1">{claim.reason}</p>
            <p className="font-display text-xl font-semibold text-ink mt-2">{formatCurrency(claim.claimAmount)}</p>
          </div>
          <Textarea
            label="Remarks (optional)"
            placeholder={decision === "APPROVED" ? "e.g. Verified documents, approved for payout." : "e.g. Insufficient documentation provided."}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
          <Button
            onClick={handleConfirm}
            disabled={loading}
            variant={decision === "REJECTED" ? "danger" : "primary"}
          >
            <ButtonSpinnerLabel loading={loading}>
              {loading ? "Saving" : decision === "APPROVED" ? "Confirm approval" : "Confirm rejection"}
            </ButtonSpinnerLabel>
          </Button>
        </div>
      )}
    </Modal>
  );
}
