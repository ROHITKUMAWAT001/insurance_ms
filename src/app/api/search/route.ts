import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const q = req.nextUrl.searchParams.get("q") || "";

  if (!q.trim()) return NextResponse.json({ policies: [], claims: [], documents: [] });

  const [policies, claims, documents] = await Promise.all([
    prisma.policy.findMany({
      where: {
        customerId: session.userId,
        OR: [
          { title: { contains: q } },
          { policyNumber: { contains: q } },
          { policyType: { contains: q } },
        ],
      },
      take: 10,
    }),
    prisma.claim.findMany({
      where: {
        policy: { customerId: session.userId },
        OR: [
          { claimNumber: { contains: q } },
          { reason: { contains: q } },
        ],
      },
      take: 10,
    }),
    prisma.document.findMany({
      where: {
        customerId: session.userId,
        fileName: { contains: q },
      },
      take: 10,
    }),
  ]);

  return NextResponse.json({ policies, claims, documents });
}
