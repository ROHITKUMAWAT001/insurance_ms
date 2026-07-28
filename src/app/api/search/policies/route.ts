import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const q = req.nextUrl.searchParams.get("q") || "";
  if (!q) return NextResponse.json({ policies: [] });

  const policies = await prisma.policy.findMany({
    where: {
      OR: [
        { title: { contains: q } },
        { policyNumber: { contains: q } },
        { customer: { name: { contains: q } } },
      ],
    },
    select: { id: true, policyNumber: true, policyType: true, title: true, status: true, premiumAmount: true },
    take: 10,
  });

  return NextResponse.json({ policies });
}
