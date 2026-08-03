"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShieldOff } from "lucide-react";
import { StatusBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { LinkButton } from "@/components/ui/Button";
import { POLICY_TYPE_LABELS } from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/utils";

type Policy = {
  id: string;
  policyNumber: string;
  policyType: string;
  title: string;
  premiumAmount: number;
  coverageAmount: number;
  startDate: string;
  endDate: string;
  status: string;
};

export function PoliciesGrid({ policies }: { policies: Policy[] }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = policies.filter((p) => {
    const matchesQuery =
      p.policyNumber.toLowerCase().includes(query.toLowerCase()) ||
      p.title.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const statuses = ["ALL", "ACTIVE", "PENDING", "EXPIRED", "CANCELLED"];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search policies..."
            className="w-full rounded-full border border-ink/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-coral focus:ring-2 focus:ring-coral/15"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                statusFilter === s ? "bg-navy text-cream" : "bg-white border border-ink/10 text-stone-600 hover:bg-ink/5"
              }`}
            >
              {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={ShieldOff}
          title="No policies found"
          description="Try a different search or filter, or browse our plans to get started."
          action={<LinkButton href="/policies" size="sm" className="mt-2">Browse plans</LinkButton>}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((policy) => (
            <Link
              key={policy.id}
              href={`/dashboard/policies/${policy.id}`}
              className="rounded-3xl border border-ink/[0.06] bg-paper p-6 block"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="rounded-full bg-sand-200 px-3 py-1 text-xs font-semibold text-stone-700">
                  {POLICY_TYPE_LABELS[policy.policyType]}
                </span>
                <StatusBadge status={policy.status} />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink mb-1">{policy.title}</h3>
              <p className="text-xs text-stone-500 mb-5">{policy.policyNumber}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-stone-500">Premium</p>
                  <p className="font-display text-xl font-semibold text-ink">{formatCurrency(policy.premiumAmount)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-stone-500">Expires</p>
                  <p className="text-sm font-medium text-ink">{formatDate(policy.endDate)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
