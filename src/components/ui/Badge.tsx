import { cn } from "@/lib/utils";

type BadgeTone = "success" | "warning" | "danger" | "info" | "neutral" | "coral";

const toneClasses: Record<BadgeTone, string> = {
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  info: "bg-info-bg text-info",
  neutral: "bg-sand-200 text-stone-700",
  coral: "bg-coral-light text-coral-dark",
};

const STATUS_TONE_MAP: Record<string, BadgeTone> = {
  ACTIVE: "success",
  APPROVED: "success",
  PAID: "success",
  PENDING: "warning",
  DUE: "warning",
  UNDER_REVIEW: "info",
  EXPIRED: "neutral",
  CANCELLED: "danger",
  REJECTED: "danger",
  OVERDUE: "danger",
  FAILED: "danger",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  const tone = STATUS_TONE_MAP[status] || "neutral";
  return (
    <Badge tone={tone} className={className}>
      {status.replace(/_/g, " ")}
    </Badge>
  );
}

export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: BadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
