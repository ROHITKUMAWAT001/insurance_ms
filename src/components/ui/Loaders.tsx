export function Spinner({ className = "h-5 w-5", color = "text-coral" }: { className?: string; color?: string }) {
  return (
    <svg className={`animate-spin ${className} ${color}`} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function PageLoader({ label = "Loading" }: { label?: string }) {
  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-4">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-4 border-sand-300" />
        <div className="absolute inset-0 rounded-full border-4 border-coral border-t-transparent animate-spin" />
      </div>
      <p className="text-sm font-medium text-stone-500">{label}…</p>
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-xl ${className}`} />;
}

export function SkeletonCard() {
  return (
    <div className="rounded-3xl border border-ink/[0.06] bg-paper p-6">
      <Skeleton className="h-4 w-24 mb-4" />
      <Skeleton className="h-8 w-32 mb-2" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

export function SkeletonTableRow({ cols = 5 }: { cols?: number }) {
  return (
    <tr>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="py-4 px-4">
          <Skeleton className="h-4 w-full max-w-[120px]" />
        </td>
      ))}
    </tr>
  );
}

export function ButtonSpinnerLabel({ loading, children }: { loading: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      {loading && <Spinner className="h-4 w-4" color="text-current" />}
      {children}
    </span>
  );
}
