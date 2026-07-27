import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Card, StatCard } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { TrendingUp, Users, ShieldCheck, FileText } from "lucide-react";
import { AdminCharts } from "@/components/dashboard/AdminCharts";
import { ExportButton } from "@/components/dashboard/ExportButton";

export default async function AdminReportsPage() {
  const [policies, claims, payments, customers] = await Promise.all([
    prisma.policy.findMany({ select: { policyType: true, status: true, premiumAmount: true, createdAt: true } }),
    prisma.claim.findMany({ select: { status: true, claimAmount: true } }),
    prisma.payment.findMany({ where: { paymentStatus: "PAID" }, select: { amount: true, paymentDate: true } }),
    prisma.user.findMany({ where: { role: "CUSTOMER" }, select: { createdAt: true } }),
  ]);

  const totalPremium = payments.reduce((sum, p) => sum + p.amount, 0);
  const totalClaimsAmount = claims.reduce((sum, c) => sum + c.claimAmount, 0);
  const approvedClaims = claims.filter((c) => c.status === "APPROVED").length;
  const approvalRate = claims.length > 0 ? Math.round((approvedClaims / claims.length) * 100) : 0;

  const policyTypeCounts: Record<string, number> = {};
  for (const p of policies) policyTypeCounts[p.policyType] = (policyTypeCounts[p.policyType] || 0) + 1;
  const policyTypeData = Object.entries(policyTypeCounts).map(([type, count]) => ({
    name: POLICY_TYPE_LABELS[type] || type,
    value: count,
  }));

  const monthlyMap: Record<string, number> = {};
  for (const p of payments) {
    const key = new Date(p.paymentDate).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
    monthlyMap[key] = (monthlyMap[key] || 0) + p.amount;
  }
  const monthlyData = Object.entries(monthlyMap).slice(-6).map(([month, amount]) => ({ month, amount }));

  const claimStatusCounts: Record<string, number> = {};
  for (const c of claims) claimStatusCounts[c.status] = (claimStatusCounts[c.status] || 0) + 1;

  return (
    <div className="flex flex-col gap-8">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/visuals/16x9/admin-analytics-scene-16x9.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="relative px-6 py-10 sm:px-10 sm:py-14 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Reports & Analytics</h1>
            <p className="text-stone-600 mt-1">Monthly business performance at a glance.</p>
          </div>
          <ExportButton />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard label="Total Premium Collected" value={formatCurrency(totalPremium)} icon={<TrendingUp className="h-5 w-5" />} accent="success" />
        <StatCard label="Total Claims Value" value={formatCurrency(totalClaimsAmount)} icon={<FileText className="h-5 w-5" />} accent="coral" />
        <StatCard label="Claim Approval Rate" value={`${approvalRate}%`} icon={<ShieldCheck className="h-5 w-5" />} accent="navy" />
        <StatCard label="Total Customers" value={customers.length} icon={<Users className="h-5 w-5" />} accent="gold" />
      </div>

      <AdminCharts policyTypeData={policyTypeData} monthlyData={monthlyData} />

      <Card className="p-6">
        <h2 className="font-display text-lg font-semibold text-ink mb-5">Claims by status</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(claimStatusCounts).map(([status, count]) => (
            <div key={status} className="rounded-2xl bg-sand-100 p-5 text-center">
              <p className="font-display text-3xl font-semibold text-ink">{count}</p>
              <p className="text-xs text-stone-500 font-medium mt-1">{status.replace("_", " ")}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
