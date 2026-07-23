import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { generatePolicyNumber } from "@/lib/utils";

const policySchema = z.object({
  customerId: z.string().min(1),
  policyType: z.enum(["HEALTH", "LIFE", "VEHICLE", "HOME", "TRAVEL"]),
  title: z.string().min(2),
  description: z.string().optional(),
  premiumAmount: z.number().positive(),
  coverageAmount: z.number().positive(),
  startDate: z.string(),
  endDate: z.string(),
});

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !["AGENT", "ADMIN"].includes(session.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = policySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const data = parsed.data;

  const policy = await prisma.policy.create({
    data: {
      policyNumber: generatePolicyNumber(),
      policyType: data.policyType,
      title: data.title,
      description: data.description,
      premiumAmount: data.premiumAmount,
      coverageAmount: data.coverageAmount,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate),
      status: "ACTIVE",
      customerId: data.customerId,
      agentId: session.userId,
    },
  });

  // Create a first payment due
  await prisma.payment.create({
    data: {
      policyId: policy.id,
      amount: data.premiumAmount,
      dueDate: new Date(data.startDate),
      paymentStatus: "DUE",
    },
  });

  await prisma.notification.create({
    data: {
      userId: data.customerId,
      title: "New policy created",
      message: `A new ${data.title} policy (${policy.policyNumber}) has been created for you.`,
      type: "success",
    },
  });

  return NextResponse.json({ policy });
}
