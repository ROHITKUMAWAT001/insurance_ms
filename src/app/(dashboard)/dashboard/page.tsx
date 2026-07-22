import Link from "next/link";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard, Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { ShieldCheck, FileText, Landmark, AlertTriangle, ArrowRight, ShieldOff } from "lucide-react";
import { PremiumChart } from "@/components/dashboard/PremiumChart";

export default async function CustomerDashboardPage() {
  const session = await getSession();
  const customerId = session!.userId;

  const [policies, claims, payments] = await Promise.all([
    prisma.policy.findMany({ where: { customerId }, orderBy: { createdAt: "desc" } }),
    prisma.claim.findMany({ where: { policy: { customerId } }, include: { policy: true }, orderBy: { submissionDate: "desc" }, take: 5 }),
    prisma.payment.findMany({ where: { policy: { customerId } }, include: { policy: true }, orderBy: { dueDate: "asc" } }),
  ]);

  const activePolicies = policies.filter((p) => p.status === "ACTIVE").length;
  const pendingClaims = claims.filter((c) => c.status === "PENDING" || c.status === "UNDER_REVIEW").length;
  const upcomingPayment = payments.find((p) => p.paymentStatus === "DUE" || p.paymentStatus === "OVERDUE");
  const totalCoverage = policies.reduce((sum, p) => sum + (p.status === "ACTIVE" ? p.coverageAmount : 0), 0);

  const chartData = payments
    .filter((p) => p.paymentStatus === "PAID")
    .slice(-8)
    .map((p) => ({ month: formatDate(p.paymentDate).split(" ").slice(0, 2).join(" "), amount: p.amount }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
          Welcome back, {session!.name.split(" ")[0]} 👋
        </h1>
        <p className="text-stone-600 mt-1">Here's a snapshot of your insurance activity.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Active Policies" value={activePolicies} icon={<ShieldCheck className="h-5 w-5" />} accent="coral" />
        <StatCard label="Pending Claims" value={pendingClaims} icon={<FileText className="h-5 w-5" />} accent="gold" />
        <StatCard
          label="Next Premium Due"
          value={upcomingPayment ? formatCurrency(upcomingPayment.amount) : "—"}
          hint={upcomingPayment ? formatDate(upcomingPayment.dueDate) : "No dues"}
          icon={<Landmark className="h-5 w-5" />}
          accent="navy"
        />
        <StatCard label="Total Coverage" value={formatCurrency(totalCoverage)} icon={<AlertTriangle className="h-5 w-5" />} accent="success" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-lg font-semibold text-ink">Premium payment history</h2>
          </div>
          {chartData.length > 0 ? (
            <PremiumChart data={chartData} />
          ) : (
            <EmptyState icon={Landmark} title="No payments yet" description="Your payment history will appear here once you make your first premium payment." />
          )}
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg font-semibold text-ink">Recent claims</h2>
            <Link href="/dashboard/claims" className="text-xs font-semibold text-coral flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {claims.length === 0 ? (
            <EmptyState icon={FileText} title="No claims yet" description="Submit a claim from any active policy when you need to." />
          ) : (
            <div className="flex flex-col gap-3">
              {claims.map((claim) => (
                <div key={claim.id} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{claim.claimNumber}</p>
                    <p className="text-xs text-stone-500">{POLICY_TYPE_LABELS[claim.policy.policyType]}</p>
                  </div>
                  <StatusBadge status={claim.status} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-semibold text-ink">My policies</h2>
          <Link href="/dashboard/policies" className="text-xs font-semibold text-coral flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {policies.length === 0 ? (
          <EmptyState
            icon={ShieldOff}
            title="No policies yet"
            description="Once an agent creates a policy for you, it will show up here."
            action={<LinkButton href="/policies" size="sm" className="mt-2">Browse plans</LinkButton>}
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-stone-500 uppercase tracking-wide border-b border-ink/[0.06]">
                  <th className="pb-3 font-semibold">Policy</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Premium</th>
                  <th className="pb-3 font-semibold">Expires</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {policies.slice(0, 5).map((policy) => (
                  <tr key={policy.id} className="border-b border-ink/[0.04] last:border-0">
                    <td className="py-3.5 font-semibold text-ink">
                      <Link href={`/dashboard/policies/${policy.id}`} className="hover:text-coral">
                        {policy.policyNumber}
                      </Link>
                    </td>
                    <td className="py-3.5 text-stone-600">{POLICY_TYPE_LABELS[policy.policyType]}</td>
                    <td className="py-3.5 text-stone-600">{formatCurrency(policy.premiumAmount)}</td>
                    <td className="py-3.5 text-stone-600">{formatDate(policy.endDate)}</td>
                    <td className="py-3.5">
                      <StatusBadge status={policy.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
