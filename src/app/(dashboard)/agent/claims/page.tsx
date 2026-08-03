import { prisma } from "@/lib/prisma";
import { ClaimsReviewSection } from "@/components/dashboard/ClaimsReviewSection";

export default async function AgentClaimsPage() {
  const claims = await prisma.claim.findMany({
    include: { policy: { include: { customer: true } } },
    orderBy: { submissionDate: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Claims Review</h1>
        <p className="text-stone-600 mt-1">Verify documents and approve or reject submitted claims.</p>
      </div>
      <ClaimsReviewSection
        basePath="/agent"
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
