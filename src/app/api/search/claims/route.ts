import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const q = req.nextUrl.searchParams.get("q") || "";
  if (!q) return NextResponse.json({ claims: [] });

  const claims = await prisma.claim.findMany({
    where: {
      OR: [
        { claimNumber: { contains: q } },
        { reason: { contains: q } },
      ],
    },
    select: { id: true, claimNumber: true, status: true, claimAmount: true, reason: true, submissionDate: true },
    take: 10,
  });

  return NextResponse.json({ claims });
}
