"use client";

export default function CustomerDashboardError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h2 className="font-display text-xl font-semibold text-ink mb-2">Error loading page</h2>
      <p className="text-stone-600 mb-4 text-sm">{error.message || "Something went wrong."}</p>
      <button onClick={reset} className="rounded-xl bg-coral px-5 py-2 text-sm font-semibold text-white">
        Try again
      </button>
    </div>
  );
}
