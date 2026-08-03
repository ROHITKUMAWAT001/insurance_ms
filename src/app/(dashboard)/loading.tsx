export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-ink/20 border-t-coral animate-spin" />
        <p className="text-sm text-stone-500">Loading dashboard…</p>
      </div>
    </div>
  );
}
