import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession, hashPassword } from "@/lib/auth";

const employeeSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(["AGENT", "ADMIN"]),
  phone: z.string().optional(),
});

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const employees = await prisma.user.findMany({
    where: { role: { in: ["AGENT", "ADMIN"] } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ employees: employees.map(({ password, ...e }) => e) });
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = employeeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
  }

  const { name, email, role, phone } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
  }

  const tempPassword = "welcome123";
  const hashed = await hashPassword(tempPassword);

  const employee = await prisma.user.create({
    data: { name, email, phone, password: hashed, role },
  });

  const { password, ...safeEmployee } = employee;
  return NextResponse.json({ employee: safeEmployee, tempPassword });
}
