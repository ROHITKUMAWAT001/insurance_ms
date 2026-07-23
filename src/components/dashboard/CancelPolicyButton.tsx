"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/Toast";

export function CancelPolicyButton({ policyId }: { policyId: string }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { push } = useToast();
  const router = useRouter();

  async function handleCancel() {
    setLoading(true);
    try {
      const res = await fetch(`/api/policies/${policyId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      push("success", "Policy cancelled");
      router.refresh();
    } catch {
      push("error", "Failed to cancel policy");
    } finally {
      setLoading(false);
      setOpen(false);
    }
  }

  return (
    <>
      <Button variant="danger" size="sm" onClick={() => setOpen(true)}>
        Cancel Policy
      </Button>
      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleCancel}
        title="Cancel Policy"
        message="Are you sure you want to cancel this policy? This action cannot be undone."
        confirmLabel="Yes, cancel policy"
        loading={loading}
      />
    </>
  );
}
