import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword } from "@/lib/auth";

const customerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  address: z.string().optional(),
  dob: z.string().optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session || !["AGENT", "ADMIN"].includes(session.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const customers = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
    include: { policiesAsCustomer: true },
  });

  return NextResponse.json({
    customers: customers.map(({ password, ...c }) => c),
  });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || !["AGENT", "ADMIN"].includes(session.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = customerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const { name, email, phone, address, dob } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
  }

  const tempPassword = "welcome123";
  const hashed = await hashPassword(tempPassword);

  const customer = await prisma.user.create({
    data: {
      name,
      email,
      phone,
      address,
      dob: dob ? new Date(dob) : undefined,
      password: hashed,
      role: "CUSTOMER",
    },
  });

  await prisma.notification.create({
    data: {
      userId: customer.id,
      title: "Welcome to Coverly",
      message: `Your account was created by an agent. Temporary password: ${tempPassword}`,
      type: "info",
    },
  });

  const { password, ...safeCustomer } = customer;
  return NextResponse.json({ customer: safeCustomer, tempPassword });
}
