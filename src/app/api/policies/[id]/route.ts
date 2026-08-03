import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const policy = await prisma.policy.findFirst({
    where: { id, customerId: session.userId },
  });

  if (!policy) {
    return NextResponse.json({ error: "Policy not found" }, { status: 404 });
  }

  const updated = await prisma.policy.update({
    where: { id },
    data: {
      status: body.status || policy.status,
      title: body.title || policy.title,
      description: body.description ?? policy.description,
    },
  });

  return NextResponse.json({ policy: updated });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  if (session.role !== "ADMIN" && session.role !== "AGENT") {
    return NextResponse.json({ error: "Only admins and agents can delete policies" }, { status: 403 });
  }

  const policy = await prisma.policy.findUnique({ where: { id } });
  if (!policy) {
    return NextResponse.json({ error: "Policy not found" }, { status: 404 });
  }

  await prisma.policy.delete({ where: { id } });

  return NextResponse.json({ success: true });
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const policy = await prisma.policy.findFirst({
    where: { id, customerId: session.userId },
  });

  if (!policy) {
    return NextResponse.json({ error: "Policy not found" }, { status: 404 });
  }

  if (policy.status !== "ACTIVE") {
    return NextResponse.json({ error: "Only active policies can be renewed" }, { status: 400 });
  }

  const renewed = await prisma.policy.create({
    data: {
      policyNumber: `POL-${Date.now()}`,
      policyType: policy.policyType,
      title: policy.title,
      description: policy.description,
      premiumAmount: body.premiumAmount ?? policy.premiumAmount,
      coverageAmount: body.coverageAmount ?? policy.coverageAmount,
      startDate: new Date(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      status: "ACTIVE",
      customerId: session.userId,
    },
  });

  return NextResponse.json({ policy: renewed });
}
