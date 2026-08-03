"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, FileText, XCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Input";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { EmptyState } from "@/components/ui/EmptyState";
import { useToast } from "@/components/ui/Toast";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

type ClaimData = {
  id: string;
  claimNumber: string;
  claimAmount: number;
  reason: string;
  description: string | null;
  status: string;
  submissionDate: string;
  resolvedDate: string | null;
  remarks: string | null;
  policy: {
    policyNumber: string;
    policyType: string;
    title: string;
    customer: { id: string; name: string; email: string; phone: string | null };
  };
  documents: { id: string; fileName: string; filePath: string; fileType: string; fileSize: number | null; uploadedAt: string }[];
  reviewedBy: { name: string } | null;
};

export function ClaimDetailView({ claim, canReview }: { claim: ClaimData; canReview: boolean }) {
  const router = useRouter();
  const { push } = useToast();
  const [showReview, setShowReview] = useState(false);
  const [decision, setDecision] = useState<"APPROVED" | "REJECTED">("APPROVED");
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  const needsReview = claim.status === "PENDING" || claim.status === "UNDER_REVIEW";

  async function handleReview() {
    setLoading(true);
    try {
      const res = await fetch(`/api/claims/${claim.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: decision, remarks }),
      });
      if (!res.ok) {
        const data = await res.json();
        push("error", data.error || "Failed to update claim");
        return;
      }
      push(decision === "APPROVED" ? "success" : "info", `Claim ${claim.claimNumber} has been ${decision.toLowerCase()}.`);
      setShowReview(false);
      router.refresh();
    } catch {
      push("error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/admin/claims"
        className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-ink w-fit"
      >
        <ArrowLeft className="h-4 w-4" /> Back to claims
      </Link>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <span className="rounded-full bg-sand-200 px-3 py-1 text-xs font-semibold text-stone-700">
              {POLICY_TYPE_LABELS[claim.policy.policyType]}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-3">{claim.claimNumber}</h1>
            <p className="text-stone-500 text-sm mt-1">Filed on {formatDate(claim.submissionDate)}</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={claim.status} className="text-sm px-4 py-1.5" />
            {canReview && needsReview && (
              <>
                <Button size="sm" variant="outline" onClick={() => { setDecision("REJECTED"); setShowReview(true); }}>
                  <XCircle className="h-4 w-4 text-danger" /> Reject
                </Button>
                <Button size="sm" onClick={() => { setDecision("APPROVED"); setShowReview(true); }}>
                  <CheckCircle2 className="h-4 w-4" /> Approve
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <Info label="Claim Amount" value={formatCurrency(claim.claimAmount)} />
          <Info label="Policy" value={claim.policy.policyNumber} />
          <Info label="Customer" value={claim.policy.customer.name} />
          {claim.resolvedDate ? <Info label="Resolved Date" value={formatDate(claim.resolvedDate)} /> : <Info label="Status" value={claim.status.replace("_", " ")} />}
        </div>

        <div className="border-t border-ink/[0.06] pt-6 flex flex-col gap-4">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Reason</p>
            <p className="text-ink font-medium">{claim.reason}</p>
          </div>
          {claim.description && (
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Description</p>
              <p className="text-stone-600 leading-relaxed">{claim.description}</p>
            </div>
          )}
          {claim.remarks && (
            <div>
              <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Reviewer Remarks</p>
              <p className="text-stone-600 leading-relaxed">{claim.remarks}</p>
            </div>
          )}
          {claim.reviewedBy && (
            <p className="text-sm text-stone-500">
              Reviewed by <span className="font-semibold text-ink">{claim.reviewedBy.name}</span>
            </p>
          )}
        </div>

        <div className="border-t border-ink/[0.06] pt-6 mt-6">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">Customer Details</p>
          <p className="text-sm text-ink">{claim.policy.customer.name}</p>
          <p className="text-sm text-stone-500">{claim.policy.customer.email}</p>
          {claim.policy.customer.phone && <p className="text-sm text-stone-500">{claim.policy.customer.phone}</p>}
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-5">Supporting Documents</h2>
        {claim.documents.length === 0 ? (
          <EmptyState icon={FileText} title="No documents attached" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {claim.documents.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">{d.fileName}</p>
                  <p className="text-xs text-stone-500">{formatDate(d.uploadedAt)}{d.fileSize ? ` · ${(d.fileSize / 1024).toFixed(1)} KB` : ""}</p>
                </div>
                <a href={d.filePath} download aria-label={`Download ${d.fileName}`}>
                  <Download className="h-4 w-4 text-stone-500 shrink-0 ml-3" />
                </a>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal open={showReview} onClose={() => setShowReview(false)} title={decision === "APPROVED" ? "Approve claim" : "Reject claim"} maxWidth="max-w-md">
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
          <Button onClick={handleReview} disabled={loading} variant={decision === "REJECTED" ? "danger" : "primary"}>
            <ButtonSpinnerLabel loading={loading}>
              {loading ? "Saving" : decision === "APPROVED" ? "Confirm approval" : "Confirm rejection"}
            </ButtonSpinnerLabel>
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-sand-100 p-4">
      <p className="text-xs text-stone-500 font-medium mb-1">{label}</p>
      <p className="font-display text-lg font-semibold text-ink">{value}</p>
    </div>
  );
}
