import { prisma } from "@/lib/prisma";
import { CustomersSection } from "@/components/dashboard/CustomersSection";

export default async function AgentCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
    include: { policiesAsCustomer: { select: { id: true, status: true } } },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Customers</h1>
        <p className="text-stone-600 mt-1">Register new customers and manage their policies.</p>
      </div>
      <CustomersSection
        customers={customers.map((c) => ({
          id: c.id,
          name: c.name,
          email: c.email,
          phone: c.phone,
          createdAt: c.createdAt.toISOString(),
          policiesAsCustomer: c.policiesAsCustomer,
        }))}
      />
    </div>
  );
}
