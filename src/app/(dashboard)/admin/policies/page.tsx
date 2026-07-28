import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { Pagination } from "@/components/ui/Pagination";
import { ShieldOff } from "lucide-react";

const PER_PAGE = 12;

export default async function AdminPoliciesPage(props: { searchParams?: Promise<{ q?: string; page?: string }> }) {
  const searchParams = await props.searchParams;
  const q = searchParams?.q?.trim() || "";
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10) || 1);

  const where = q ? { OR: [{ title: { contains: q } }, { policyNumber: { contains: q } }, { customer: { name: { contains: q } } }] } : {};

  const [policies, total] = await Promise.all([
    prisma.policy.findMany({ where, include: { customer: true, agent: true }, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    prisma.policy.count({ where }),
  ]);

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">All Policies</h1>
        <p className="text-stone-600 mt-1">Every policy issued on the platform.</p>
      </div>

      <Card className="overflow-hidden">
        {policies.length === 0 ? (
          <div className="p-8">
            <EmptyState icon={ShieldOff} title="No policies yet" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-stone-500 uppercase tracking-wide bg-sand-100">
                  <th className="py-3.5 px-5 font-semibold">Policy</th>
                  <th className="py-3.5 px-5 font-semibold">Customer</th>
                  <th className="py-3.5 px-5 font-semibold">Agent</th>
                  <th className="py-3.5 px-5 font-semibold">Type</th>
                  <th className="py-3.5 px-5 font-semibold">Premium</th>
                  <th className="py-3.5 px-5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {policies.map((p) => (
                  <tr key={p.id} className="border-t border-ink/[0.04]">
                    <td className="py-4 px-5"><Link href={`/admin/policies/${p.id}`} className="font-semibold text-ink hover:text-coral transition">{p.policyNumber}</Link></td>
                    <td className="py-4 px-5 text-stone-600">{p.customer.name}</td>
                    <td className="py-4 px-5 text-stone-600">{p.agent?.name || "—"}</td>
                    <td className="py-4 px-5 text-stone-600">{POLICY_TYPE_LABELS[p.policyType]}</td>
                    <td className="py-4 px-5 text-stone-600">{formatCurrency(p.premiumAmount)}</td>
                    <td className="py-4 px-5">
                      <StatusBadge status={p.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <Pagination page={page} totalPages={totalPages} baseUrl={q ? `/admin/policies?q=${encodeURIComponent(q)}` : "/admin/policies"} />
    </div>
  );
}
