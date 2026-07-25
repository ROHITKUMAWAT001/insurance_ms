import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { generateClaimNumber } from "@/lib/utils";

const claimSchema = z.object({
  policyId: z.string().min(1),
  claimAmount: z.number().positive(),
  reason: z.string().min(5),
  description: z.string().optional(),
  documentNames: z.array(z.string()).optional(),
});

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const where =
    session.role === "CUSTOMER"
      ? { policy: { customerId: session.userId } }
      : session.role === "AGENT"
      ? {}
      : {};

  const claims = await prisma.claim.findMany({
    where,
    include: { policy: { include: { customer: true } }, reviewedBy: true },
    orderBy: { submissionDate: "desc" },
  });

  return NextResponse.json({ claims });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = claimSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const { policyId, claimAmount, reason, description, documentNames } = parsed.data;

  const policy = await prisma.policy.findFirst({ where: { id: policyId, customerId: session.userId } });
  if (!policy) return NextResponse.json({ error: "Policy not found" }, { status: 404 });

  if (policy.status !== "ACTIVE") {
    return NextResponse.json({ error: "Claims can only be filed on active policies" }, { status: 400 });
  }

  const claim = await prisma.claim.create({
    data: {
      claimNumber: generateClaimNumber(),
      policyId,
      claimAmount,
      reason,
      description,
      status: "PENDING",
    },
  });

  if (documentNames && documentNames.length > 0) {
    await prisma.document.createMany({
      data: documentNames.map((name) => ({
        customerId: session.userId,
        policyId,
        claimId: claim.id,
        fileName: name,
        fileType: "application/pdf",
        filePath: `/uploads/${name}`,
        category: "CLAIM",
      })),
    });
  }

  if (policy.agentId) {
    await prisma.notification.create({
      data: {
        userId: policy.agentId,
        title: "New claim submitted",
        message: `A new claim (${claim.claimNumber}) has been submitted and needs review.`,
        type: "info",
      },
    });
  }

  return NextResponse.json({ claim });
}
