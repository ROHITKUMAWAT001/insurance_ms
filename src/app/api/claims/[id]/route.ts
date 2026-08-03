import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const updateSchema = z.object({
  status: z.enum(["PENDING", "UNDER_REVIEW", "APPROVED", "REJECTED"]),
  remarks: z.string().optional(),
});

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session || !["AGENT", "ADMIN"].includes(session.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const claim = await prisma.claim.findUnique({ where: { id }, include: { policy: true } });
  if (!claim) return NextResponse.json({ error: "Claim not found" }, { status: 404 });

  const updated = await prisma.claim.update({
    where: { id },
    data: {
      status: parsed.data.status,
      remarks: parsed.data.remarks,
      reviewedById: session.userId,
      resolvedDate: ["APPROVED", "REJECTED"].includes(parsed.data.status) ? new Date() : null,
    },
  });

  await prisma.notification.create({
    data: {
      userId: claim.policy.customerId,
      title: `Claim ${parsed.data.status.toLowerCase().replace("_", " ")}`,
      message: `Your claim ${claim.claimNumber} status has been updated to ${parsed.data.status.replace("_", " ")}.`,
      type: parsed.data.status === "APPROVED" ? "success" : parsed.data.status === "REJECTED" ? "error" : "info",
    },
  });

  return NextResponse.json({ claim: updated });
}
