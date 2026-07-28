"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FileText, Search as SearchIcon, ShieldCheck, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCurrency, formatDate } from "@/lib/utils";
import { POLICY_TYPE_LABELS } from "@/lib/constants";

type PolicyResult = { id: string; policyNumber: string; policyType: string; title: string; status: string; premiumAmount: number };
type ClaimResult = { id: string; claimNumber: string; status: string; claimAmount: number; reason: string; submissionDate: string };
type CustomerResult = { id: string; name: string; email: string; phone: string | null };

export function SearchView({ basePath }: { basePath: string }) {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";

  const [policies, setPolicies] = useState<PolicyResult[]>([]);
  const [claims, setClaims] = useState<ClaimResult[]>([]);
  const [customers, setCustomers] = useState<CustomerResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!q) { setLoading(false); return; }
    async function search() {
      try {
        const [pRes, cRes, custRes] = await Promise.all([
          fetch(`/api/search/policies?q=${encodeURIComponent(q)}`),
          fetch(`/api/search/claims?q=${encodeURIComponent(q)}`),
          fetch(`/api/search/customers?q=${encodeURIComponent(q)}`),
        ]);
        if (pRes.ok) { const d = await pRes.json(); setPolicies(d.policies); }
        if (cRes.ok) { const d = await cRes.json(); setClaims(d.claims); }
        if (custRes.ok) { const d = await custRes.json(); setCustomers(d.customers); }
      } catch {
      } finally {
        setLoading(false);
      }
    }
    search();
  }, [q]);

  const hasResults = policies.length > 0 || claims.length > 0 || customers.length > 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">Search results</h1>
        <p className="text-stone-600 mt-1">{q ? `Results for "${q}"` : "Enter a search term to find policies, claims, and customers."}</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-stone-500">Searching...</div>
      ) : !q ? null : !hasResults ? (
        <EmptyState icon={SearchIcon} title="No results found" description={`Nothing matched "${q}". Try a different keyword.`} />
      ) : (
        <div className="flex flex-col gap-6">
          {policies.length > 0 && (
            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-4 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-coral" /> Policies ({policies.length})
              </h2>
              <div className="flex flex-col gap-2">
                {policies.map((p) => (
                  <Link key={p.id} href={`${basePath}/policies/${p.id}`} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3.5 hover:border-coral/30 transition">
                    <div>
                      <p className="text-sm font-semibold text-ink">{p.policyNumber}</p>
                      <p className="text-xs text-stone-500">{POLICY_TYPE_LABELS[p.policyType]} · {p.title}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-stone-500">{formatCurrency(p.premiumAmount)}</span>
                      <StatusBadge status={p.status} />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {claims.length > 0 && (
            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-coral" /> Claims ({claims.length})
              </h2>
              <div className="flex flex-col gap-2">
                {claims.map((c) => (
                  <Link key={c.id} href={`${basePath}/claims/${c.id}`} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3.5 hover:border-coral/30 transition">
                    <div>
                      <p className="text-sm font-semibold text-ink">{c.claimNumber}</p>
                      <p className="text-xs text-stone-500">{c.reason} · {formatDate(c.submissionDate)}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-stone-500">{formatCurrency(c.claimAmount)}</span>
                      <StatusBadge status={c.status} />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {customers.length > 0 && (
            <Card className="p-6">
              <h2 className="font-display text-lg font-semibold text-ink mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-coral" /> Customers ({customers.length})
              </h2>
              <div className="flex flex-col gap-2">
                {customers.map((c) => (
                  <Link key={c.id} href={`${basePath}/customers/${c.id}`} className="flex items-center justify-between rounded-xl border border-ink/[0.06] p-3.5 hover:border-coral/30 transition">
                    <div>
                      <p className="text-sm font-semibold text-ink">{c.name}</p>
                      <p className="text-xs text-stone-500">{c.email}{c.phone ? ` · ${c.phone}` : ""}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
