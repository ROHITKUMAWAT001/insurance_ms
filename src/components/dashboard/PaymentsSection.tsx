"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, Landmark } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

type Payment = {
  id: string;
  amount: number;
  dueDate: string;
  paymentDate: string;
  paymentStatus: string;
  method?: string | null;
  transactionId?: string | null;
  policy: { policyNumber: string; policyType: string; title: string };
};

export function PaymentsSection({ payments }: { payments: Payment[] }) {
  const [payingId, setPayingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { push } = useToast();
  const router = useRouter();

  const dueOrOverdue = payments.filter((p) => p.paymentStatus === "DUE" || p.paymentStatus === "OVERDUE");
  const overdueCount = payments.filter((p) => p.paymentStatus === "OVERDUE").length;

  async function handlePay() {
    if (!payingId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/payments/${payingId}/pay`, { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        push("error", data.error || "Payment failed");
        setLoading(false);
        return;
      }
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setPayingId(null);
        setSuccess(false);
        router.refresh();
        push("success", "Payment successful!");
      }, 1400);
    } catch {
      push("error", "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {overdueCount > 0 && (
        <div className="flex items-center gap-3 rounded-2xl bg-danger-bg border border-danger/20 px-5 py-4">
          <AlertTriangle className="h-5 w-5 text-danger shrink-0" />
          <p className="text-sm font-medium text-danger">
            You have {overdueCount} overdue payment{overdueCount > 1 ? "s" : ""}. Pay now to keep your policy active.
          </p>
        </div>
      )}

      {payments.length === 0 ? (
        <EmptyState icon={Landmark} title="No payment records" description="Your premium payment history will appear here." />
      ) : (
        <div className="rounded-3xl border border-ink/[0.06] bg-paper overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-stone-500 uppercase tracking-wide bg-sand-100">
                  <th className="py-3.5 px-5 font-semibold">Policy</th>
                  <th className="py-3.5 px-5 font-semibold">Amount</th>
                  <th className="py-3.5 px-5 font-semibold">Due Date</th>
                  <th className="py-3.5 px-5 font-semibold">Status</th>
                  <th className="py-3.5 px-5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-t border-ink/[0.04]">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-ink">{p.policy.policyNumber}</p>
                      <p className="text-xs text-stone-500">{POLICY_TYPE_LABELS[p.policy.policyType]}</p>
                    </td>
                    <td className="py-4 px-5 font-semibold text-ink">{formatCurrency(p.amount)}</td>
                    <td className="py-4 px-5 text-stone-600">{formatDate(p.dueDate)}</td>
                    <td className="py-4 px-5">
                      <StatusBadge status={p.paymentStatus} />
                    </td>
                    <td className="py-4 px-5 text-right">
                      {(p.paymentStatus === "DUE" || p.paymentStatus === "OVERDUE") && (
                        <Button size="sm" onClick={() => setPayingId(p.id)}>
                          Pay now
                        </Button>
                      )}
                      {p.paymentStatus === "PAID" && <span className="text-xs text-stone-400">{p.transactionId}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal open={!!payingId} onClose={() => !loading && setPayingId(null)} title={success ? "" : "Confirm payment"} maxWidth="max-w-sm">
        {success ? (
          <div className="text-center py-6">
            <div className="h-16 w-16 mx-auto rounded-full bg-success-bg text-success flex items-center justify-center mb-4">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-lg font-semibold text-ink mb-1">Payment successful</h3>
            <p className="text-sm text-stone-500">Your premium has been recorded.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl bg-sand-100 p-5 text-center">
              <p className="text-xs text-stone-500 mb-1">Amount to pay</p>
              <p className="font-display text-3xl font-semibold text-ink">
                {formatCurrency(payments.find((p) => p.id === payingId)?.amount || 0)}
              </p>
            </div>
            <Button onClick={handlePay} disabled={loading} size="lg">
              <ButtonSpinnerLabel loading={loading}>{loading ? "Processing" : "Confirm & pay via UPI"}</ButtonSpinnerLabel>
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
