import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [policies, claims, payments] = await Promise.all([
    prisma.policy.findMany(),
    prisma.claim.findMany(),
    prisma.payment.findMany({ where: { paymentStatus: "PAID" } }),
  ]);

  const header = "Type,Status,Amount,Date";
  const policyRows = policies.map((p) => `Policy,${p.status},${p.premiumAmount},${p.createdAt.toISOString()}`);
  const claimRows = claims.map((c) => `Claim,${c.status},${c.claimAmount},${c.submissionDate.toISOString()}`);
  const paymentRows = payments.map((p) => `Payment,${p.paymentStatus},${p.amount},${p.paymentDate.toISOString()}`);

  const csv = [header, ...policyRows, ...claimRows, ...paymentRows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="coverly-report-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
