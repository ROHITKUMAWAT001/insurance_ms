import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PoliciesGrid } from "@/components/dashboard/PoliciesGrid";
import { Pagination } from "@/components/ui/Pagination";

const PER_PAGE = 12;

export default async function CustomerPoliciesPage(props: { searchParams?: Promise<{ q?: string; page?: string }> }) {
  const searchParams = await props.searchParams;
  const q = searchParams?.q?.trim() || "";
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10) || 1);
  const session = await getSession();

  const where = {
    customerId: session!.userId,
    ...(q ? { OR: [{ title: { contains: q } }, { policyNumber: { contains: q } }, { policyType: { contains: q } }] } : {}),
  };

  const [policies, total] = await Promise.all([
    prisma.policy.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * PER_PAGE, take: PER_PAGE }),
    prisma.policy.count({ where }),
  ]);

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">My Policies</h1>
        <p className="text-stone-600 mt-1">View, renew, or review any of your insurance policies.</p>
      </div>
      <PoliciesGrid
        policies={policies.map((p) => ({
          ...p,
          startDate: p.startDate.toISOString(),
          endDate: p.endDate.toISOString(),
        }))}
      />
      <Pagination page={page} totalPages={totalPages} baseUrl={q ? `/dashboard/policies?q=${encodeURIComponent(q)}` : "/dashboard/policies"} />
    </div>
  );
}
