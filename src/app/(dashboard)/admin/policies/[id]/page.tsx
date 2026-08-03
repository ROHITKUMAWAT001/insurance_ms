import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PolicyDetailView } from "@/components/dashboard/PolicyDetailView";

export default async function AdminPolicyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const policy = await prisma.policy.findUnique({
    where: { id },
    include: {
      customer: { select: { id: true, name: true, email: true, phone: true } },
      agent: { select: { id: true, name: true, email: true } },
      payments: { orderBy: { dueDate: "asc" } },
      claims: { orderBy: { submissionDate: "desc" } },
      documents: true,
    },
  });

  if (!policy) notFound();

  return (
    <PolicyDetailView
      policy={{
        ...policy,
        startDate: policy.startDate.toISOString(),
        endDate: policy.endDate.toISOString(),
        payments: policy.payments.map((p) => ({ ...p, dueDate: p.dueDate.toISOString() })),
        claims: policy.claims.map((c) => ({ ...c, submissionDate: c.submissionDate.toISOString(), claimAmount: c.claimAmount })),
        documents: policy.documents.map((d) => ({ ...d, uploadedAt: d.uploadedAt.toISOString() })),
      }}
      basePath="/admin"
    />
  );
}
