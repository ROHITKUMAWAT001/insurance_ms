import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const payment = await prisma.payment.findFirst({
    where: { id, policy: { customerId: session.userId } },
    include: { policy: true },
  });

  if (!payment) return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  if (payment.paymentStatus === "PAID") {
    return NextResponse.json({ error: "This payment has already been made" }, { status: 400 });
  }

  const updated = await prisma.payment.update({
    where: { id },
    data: {
      paymentStatus: "PAID",
      paymentDate: new Date(),
      method: "UPI",
      transactionId: `TXN${Math.floor(Math.random() * 1000000000)}`,
    },
  });

  return NextResponse.json({ payment: updated });
}
