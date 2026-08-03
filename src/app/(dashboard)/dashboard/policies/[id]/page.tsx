import { notFound } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CancelPolicyButton } from "@/components/dashboard/CancelPolicyButton";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { ArrowLeft, Download, FileText, Landmark, ChevronRight } from "lucide-react";

export default async function PolicyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  const policy = await prisma.policy.findFirst({
    where: { id, customerId: session!.userId },
    include: {
      payments: { orderBy: { dueDate: "asc" } },
      claims: { orderBy: { submissionDate: "desc" } },
      documents: true,
      agent: true,
    },
  });

  if (!policy) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/dashboard/policies" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-ink w-fit">
        <ArrowLeft className="h-4 w-4" /> Back to policies
      </Link>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <span className="rounded-full bg-sand-200 px-3 py-1 text-xs font-semibold text-stone-700">
              {POLICY_TYPE_LABELS[policy.policyType]}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink mt-3">{policy.title}</h1>
            <p className="text-stone-500 text-sm mt-1">{policy.policyNumber}</p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={policy.status} className="text-sm px-4 py-1.5" />
            {policy.status === "ACTIVE" && (
              <>
                <LinkButton href={`/dashboard/policies/${policy.id}/renew`} variant="outline" size="sm">Renew</LinkButton>
                <CancelPolicyButton policyId={policy.id} />
              </>
            )}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <Info label="Premium" value={formatCurrency(policy.premiumAmount)} />
          <Info label="Coverage" value={formatCurrency(policy.coverageAmount)} />
          <Info label="Start Date" value={formatDate(policy.startDate)} />
          <Info label="Expiry Date" value={formatDate(policy.endDate)} />
        </div>

        {policy.description && (
          <p className="text-stone-600 leading-relaxed border-t border-ink/[0.06] pt-6">{policy.description}</p>
        )}

        {policy.agent && (
          <p className="text-sm text-stone-500 mt-4">Managed by agent <span className="font-semibold text-ink">{policy.agent.name}</span></p>
        )}
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-display text-lg font-semibold text-ink mb-5">Payment history</h2>
          {policy.payments.length === 0 ? (
            <EmptyState icon={Landmark} title="No payments recorded" />
          ) : (
            <div className="flex flex-col gap-2">
              {policy.payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3.5">
                  <div>
                    <p className="text-sm font-semibold text-ink">{formatCurrency(p.amount)}</p>
                    <p className="text-xs text-stone-500">Due {formatDate(p.dueDate)}</p>
                  </div>
                  <StatusBadge status={p.paymentStatus} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-semibold text-ink">Claims on this policy</h2>
            <Link href="/dashboard/claims" className="text-xs font-semibold text-coral flex items-center gap-1">
              File a claim <ChevronRight className="h-3 w-3" />
            </Link>
          </div>
          {policy.claims.length === 0 ? (
            <EmptyState icon={FileText} title="No claims filed" />
          ) : (
            <div className="flex flex-col gap-2">
              {policy.claims.map((c) => (
                <Link key={c.id} href={`/dashboard/claims/${c.id}`} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3.5 hover:border-coral/30 transition">
                  <div>
                    <p className="text-sm font-semibold text-ink">{c.claimNumber}</p>
                    <p className="text-xs text-stone-500">{formatCurrency(c.claimAmount)}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-5">Documents</h2>
        {policy.documents.length === 0 ? (
          <EmptyState icon={FileText} title="No documents uploaded" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {policy.documents.map((d) => (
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
