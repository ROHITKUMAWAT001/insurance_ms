import Image from "next/image";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ClaimsSection } from "@/components/dashboard/ClaimsSection";

export default async function CustomerClaimsPage() {
  const session = await getSession();
  const customerId = session!.userId;

  const [claims, activePolicies] = await Promise.all([
    prisma.claim.findMany({
      where: { policy: { customerId } },
      include: { policy: true },
      orderBy: { submissionDate: "desc" },
    }),
    prisma.policy.findMany({ where: { customerId, status: "ACTIVE" } }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="relative overflow-hidden rounded-3xl">
        <Image
          src="/visuals/16x9/claims-approved-banner-16x9.png"
          alt=""
          fill
          className="object-cover"
        />
        <div className="relative px-6 py-10 sm:px-10 sm:py-14 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Claims</h1>
          <p className="text-stone-600 mt-1 max-w-md">Submit and track insurance claims for your active policies.</p>
        </div>
      </div>
      <ClaimsSection
        claims={claims.map((c) => ({
          ...c,
          submissionDate: c.submissionDate.toISOString(),
          policy: { policyNumber: c.policy.policyNumber, policyType: c.policy.policyType, title: c.policy.title },
        }))}
        activePolicies={activePolicies}
      />
    </div>
  );
}
