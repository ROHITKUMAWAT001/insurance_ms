import { prisma } from "@/lib/prisma";
import { ClaimsReviewSection } from "@/components/dashboard/ClaimsReviewSection";

export default async function AdminClaimsPage() {
  const claims = await prisma.claim.findMany({
    include: { policy: { include: { customer: true } } },
    orderBy: { submissionDate: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Claims</h1>
        <p className="text-stone-600 mt-1">Monitor and manage all claims across the platform.</p>
      </div>
      <ClaimsReviewSection
        claims={claims.map((c) => ({
          ...c,
          submissionDate: c.submissionDate.toISOString(),
          policy: {
            policyNumber: c.policy.policyNumber,
            policyType: c.policy.policyType,
            customer: { name: c.policy.customer.name, email: c.policy.customer.email },
          },
        }))}
      />
    </div>
  );
}
