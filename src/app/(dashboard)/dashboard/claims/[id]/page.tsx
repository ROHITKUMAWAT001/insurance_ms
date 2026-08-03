import { notFound } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { ArrowLeft, Download, FileText, Landmark } from "lucide-react";

export default async function CustomerClaimDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  const claim = await prisma.claim.findFirst({
    where: { id, policy: { customerId: session!.userId } },
    include: {
      policy: true,
      documents: true,
      reviewedBy: { select: { name: true } },
    },
  });

  if (!claim) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/dashboard/claims" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-ink w-fit">
        <ArrowLeft className="h-4 w-4" /> Back to claims
      </Link>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{claim.claimNumber}</h1>
            <p className="text-stone-500 text-sm mt-1">
              Filed on {formatDate(claim.submissionDate)} · {POLICY_TYPE_LABELS[claim.policy.policyType]}
            </p>
          </div>
          <StatusBadge status={claim.status} className="text-sm px-4 py-1.5" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <Info label="Claim Amount" value={formatCurrency(claim.claimAmount)} />
          <Info label="Policy" value={claim.policy.policyNumber} />
          <Info label="Status" value={claim.status.replace("_", " ")} />
          {claim.resolvedDate && <Info label="Resolved Date" value={formatDate(claim.resolvedDate)} />}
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
