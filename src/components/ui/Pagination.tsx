import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({ page, totalPages, baseUrl }: { page: number; totalPages: number; baseUrl: string }) {
  if (totalPages <= 1) return null;

  function href(p: number) {
    const sep = baseUrl.includes("?") ? "&" : "?";
    return `${baseUrl}${sep}page=${p}`;
  }

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      {page > 1 ? (
        <Link href={href(page - 1)} className="flex items-center gap-1 rounded-xl border border-ink/10 px-3 py-2 text-sm font-medium text-ink hover:bg-sand-100">
          <ChevronLeft className="h-4 w-4" /> Prev
        </Link>
      ) : (
        <span className="flex items-center gap-1 rounded-xl border border-ink/10 px-3 py-2 text-sm font-medium text-stone-400 cursor-not-allowed">
          <ChevronLeft className="h-4 w-4" /> Prev
        </span>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={href(p)}
          className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-semibold ${
            p === page ? "bg-coral text-white" : "text-ink hover:bg-sand-100"
          }`}
        >
          {p}
        </Link>
      ))}

      {page < totalPages ? (
        <Link href={href(page + 1)} className="flex items-center gap-1 rounded-xl border border-ink/10 px-3 py-2 text-sm font-medium text-ink hover:bg-sand-100">
          Next <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className="flex items-center gap-1 rounded-xl border border-ink/10 px-3 py-2 text-sm font-medium text-stone-400 cursor-not-allowed">
          Next <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </div>
  );
}
