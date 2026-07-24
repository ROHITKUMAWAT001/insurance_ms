import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { PaymentsSection } from "@/components/dashboard/PaymentsSection";

export default async function CustomerPaymentsPage() {
  const session = await getSession();
  const payments = await prisma.payment.findMany({
    where: { policy: { customerId: session!.userId } },
    include: { policy: true },
    orderBy: { dueDate: "desc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Payments</h1>
        <p className="text-stone-600 mt-1">Track premium payments and clear any dues.</p>
      </div>
      <PaymentsSection
        payments={payments.map((p) => ({
          ...p,
          dueDate: p.dueDate.toISOString(),
          paymentDate: p.paymentDate.toISOString(),
        }))}
      />
    </div>
  );
}
