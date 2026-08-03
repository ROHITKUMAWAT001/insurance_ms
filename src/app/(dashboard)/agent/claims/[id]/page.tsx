import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { ClaimDetailView } from "@/components/dashboard/ClaimDetailView";

export default async function AgentClaimDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();

  const claim = await prisma.claim.findUnique({
    where: { id },
    include: {
      policy: { include: { customer: { select: { id: true, name: true, email: true, phone: true } } } },
      documents: true,
      reviewedBy: { select: { name: true } },
    },
  });

  if (!claim) notFound();

  return (
    <ClaimDetailView
      claim={{
        ...claim,
        submissionDate: claim.submissionDate.toISOString(),
        resolvedDate: claim.resolvedDate?.toISOString() ?? null,
        documents: claim.documents.map((d) => ({ ...d, uploadedAt: d.uploadedAt.toISOString() })),
      }}
      canReview={session!.role === "AGENT"}
    />
  );
}
