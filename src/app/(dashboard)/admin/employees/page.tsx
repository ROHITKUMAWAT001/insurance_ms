import { prisma } from "@/lib/prisma";
import { EmployeesSection } from "@/components/dashboard/EmployeesSection";

export default async function AdminEmployeesPage() {
  const employees = await prisma.user.findMany({
    where: { role: { in: ["AGENT", "ADMIN"] } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Employees</h1>
        <p className="text-stone-600 mt-1">Manage agents and administrators.</p>
      </div>
      <EmployeesSection
        employees={employees.map((e) => ({
          id: e.id,
          name: e.name,
          email: e.email,
          role: e.role,
          phone: e.phone,
          createdAt: e.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
