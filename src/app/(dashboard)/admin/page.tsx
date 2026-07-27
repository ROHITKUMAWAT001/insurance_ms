import { prisma } from "@/lib/prisma";
import { StatCard, Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Users, ShieldCheck, FileText, Landmark } from "lucide-react";
import { AdminCharts } from "@/components/dashboard/AdminCharts";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

export default async function AdminDashboardPage() {
  const [customerCount, activePolicies, totalPolicies, pendingClaims, allPolicies, allPayments, recentClaims] = await Promise.all([
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.policy.count({ where: { status: "ACTIVE" } }),
    prisma.policy.count(),
    prisma.claim.count({ where: { status: { in: ["PENDING", "UNDER_REVIEW"] } } }),
    prisma.policy.findMany({ select: { policyType: true, status: true, premiumAmount: true, createdAt: true } }),
    prisma.payment.findMany({ where: { paymentStatus: "PAID" }, select: { amount: true, paymentDate: true } }),
    prisma.claim.findMany({ include: { policy: { include: { customer: true } } }, orderBy: { submissionDate: "desc" }, take: 6 }),
  ]);

  const totalPremiumCollected = allPayments.reduce((sum, p) => sum + p.amount, 0);

  const policyTypeCounts: Record<string, number> = {};
  for (const p of allPolicies) {
    policyTypeCounts[p.policyType] = (policyTypeCounts[p.policyType] || 0) + 1;
  }
  const policyTypeData = Object.entries(policyTypeCounts).map(([type, count]) => ({
    name: POLICY_TYPE_LABELS[type] || type,
    value: count,
  }));

  // Monthly premium collection (last 6 months buckets by payment date)
  const monthlyMap: Record<string, number> = {};
  for (const p of allPayments) {
    const key = new Date(p.paymentDate).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
    monthlyMap[key] = (monthlyMap[key] || 0) + p.amount;
  }
  const monthlyData = Object.entries(monthlyMap)
    .slice(-6)
    .map(([month, amount]) => ({ month, amount }));

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Business Overview</h1>
        <p className="text-stone-600 mt-1">Monitor performance across policies, claims, and revenue.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Customers" value={customerCount} icon={<Users className="h-5 w-5" />} accent="navy" />
        <StatCard label="Active Policies" value={activePolicies} hint={`${totalPolicies} total`} icon={<ShieldCheck className="h-5 w-5" />} accent="coral" />
        <StatCard label="Claims Pending" value={pendingClaims} icon={<FileText className="h-5 w-5" />} accent="gold" />
        <StatCard label="Premium Collected" value={formatCurrency(totalPremiumCollected)} icon={<Landmark className="h-5 w-5" />} accent="success" />
      </div>

      <AdminCharts policyTypeData={policyTypeData} monthlyData={monthlyData} />

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-5">Recent claims</h2>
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
      </Card>
    </div>
  );
}
