import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  as: As = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: any;
}) {
  return (
    <As
      className={cn(
        "rounded-3xl border border-ink/[0.06] bg-paper shadow-[0_2px_10px_rgba(27,35,51,0.04)]",
        className
      )}
    >
      {children}
    </As>
  );
}

export function StatCard({
  label,
  value,
  icon,
  accent = "coral",
  hint,
}: {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  accent?: "coral" | "navy" | "gold" | "success";
  hint?: string;
}) {
  const accentBg: Record<string, string> = {
    coral: "bg-coral-light text-coral-dark",
    navy: "bg-navy text-cream",
    gold: "bg-gold-light text-stone-700",
    success: "bg-success-bg text-success",
  };
  return (
    <Card className="p-6 flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-stone-500 font-medium">{label}</p>
        <p className="mt-2 text-3xl font-display font-semibold text-ink">{value}</p>
        {hint && <p className="mt-1 text-xs text-stone-500">{hint}</p>}
      </div>
      {icon && (
        <div className={cn("h-11 w-11 shrink-0 rounded-2xl flex items-center justify-center", accentBg[accent])}>
          {icon}
        </div>
      )}
    </Card>
  );
}
