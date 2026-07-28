import { Suspense } from "react";
import { SearchView } from "@/components/dashboard/SearchView";

export default function CustomerSearchPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-stone-500">Loading search...</div>}>
      <SearchView basePath="/dashboard" />
    </Suspense>
  );
}
