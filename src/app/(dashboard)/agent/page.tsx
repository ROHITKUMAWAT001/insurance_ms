import Image from "next/image";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard, Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { Users, ShieldCheck, FileText, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export default async function AgentDashboardPage() {
  const session = await getSession();
  const agentId = session!.userId;

  const [myPolicies, pendingClaims, customerCount, recentClaims] = await Promise.all([
    prisma.policy.count({ where: { agentId } }),
    prisma.claim.count({ where: { status: { in: ["PENDING", "UNDER_REVIEW"] } } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.claim.findMany({
      where: { status: { in: ["PENDING", "UNDER_REVIEW"] } },
      include: { policy: { include: { customer: true } } },
      orderBy: { submissionDate: "desc" },
      take: 6,
    }),
  ]);

  const activeManaged = await prisma.policy.count({ where: { agentId, status: "ACTIVE" } });

  return (
    <div className="flex flex-col gap-8">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/visuals/16x9/agent-desk-review-16x9.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="relative px-6 py-10 sm:px-10 sm:py-14 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            Welcome, {session!.name.split(" ")[0]}
          </h1>
          <p className="text-stone-600 mt-1">Here's what needs your attention today.</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Policies Managed" value={myPolicies} icon={<ShieldCheck className="h-5 w-5" />} accent="coral" />
        <StatCard label="Active Policies" value={activeManaged} icon={<ShieldCheck className="h-5 w-5" />} accent="success" />
        <StatCard label="Claims Awaiting Review" value={pendingClaims} icon={<Clock className="h-5 w-5" />} accent="gold" />
        <StatCard label="Total Customers" value={customerCount} icon={<Users className="h-5 w-5" />} accent="navy" />
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-semibold text-ink">Claims awaiting your review</h2>
          <Link href="/agent/claims" className="text-xs font-semibold text-coral flex items-center gap-1">
            View all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        {recentClaims.length === 0 ? (
          <EmptyState icon={FileText} title="All caught up!" description="No claims are currently awaiting review." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-stone-500 uppercase tracking-wide border-b border-ink/[0.06]">
                  <th className="pb-3 font-semibold">Claim</th>
                  <th className="pb-3 font-semibold">Customer</th>
                  <th className="pb-3 font-semibold">Amount</th>
                  <th className="pb-3 font-semibold">Filed</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map((c) => (
                  <tr key={c.id} className="border-b border-ink/[0.04] last:border-0">
                    <td className="py-3.5 font-semibold text-ink">{c.claimNumber}</td>
                    <td className="py-3.5 text-stone-600">{c.policy.customer.name}</td>
                    <td className="py-3.5 text-stone-600">{formatCurrency(c.claimAmount)}</td>
                    <td className="py-3.5 text-stone-600">{formatDate(c.submissionDate)}</td>
                    <td className="py-3.5">
                      <StatusBadge status={c.status} />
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
