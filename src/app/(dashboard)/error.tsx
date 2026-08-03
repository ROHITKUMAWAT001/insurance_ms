"use client";

export default function DashboardError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center max-w-md px-6">
        <h1 className="font-display text-3xl font-semibold text-ink mb-3">Something went wrong</h1>
        <p className="text-stone-600 mb-6">{error.message || "An unexpected error occurred."}</p>
        <button
          onClick={reset}
          className="rounded-xl bg-coral px-6 py-3 text-sm font-semibold text-white hover:bg-coral-dark"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
