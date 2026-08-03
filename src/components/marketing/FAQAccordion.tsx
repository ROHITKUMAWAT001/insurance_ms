"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "How do I file an insurance claim?",
    a: "Log in to your dashboard, go to the Claims section, select the policy you're claiming against, fill in the reason and amount, attach supporting documents (bills, reports, photos), and submit. You can track its status — Pending, Under Review, Approved or Rejected — in real time.",
  },
  {
    q: "What documents do I need to upload for a claim?",
    a: "Typically an ID proof, the incident/medical report, original bills or receipts, and any photos of damage. Exact requirements vary by policy type — our claim form will guide you through what's needed for your specific case.",
  },
  {
    q: "How long does claim approval take?",
    a: "Most claims are reviewed by an agent within 3–5 business days once all documents are verified. You'll get a notification the moment your claim status changes.",
  },
  {
    q: "Can I pay my premium after the due date?",
    a: "Yes, but a payment marked overdue may affect your policy's active status. We send reminders ahead of every due date, and you can view your full payment history and upcoming dues from the Payments tab.",
  },
  {
    q: "How do I renew an expiring policy?",
    a: "Go to My Policies, open the policy nearing expiry, and click Renew. You can review updated premium and coverage details before confirming — no need to start a fresh application.",
  },
  {
    q: "Is my personal and document data secure?",
    a: "Yes. Passwords are hashed, sessions are secured with signed tokens, and uploaded documents are only accessible to you, your assigned agent, and administrators strictly for verification purposes.",
  },
  {
    q: "Can an agent create a policy on my behalf?",
    a: "Yes — insurance agents can register customers and create policies directly. You'll get login access to review, pay premiums, and manage everything yourself going forward.",
  },
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  const filtered = FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative mb-10">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask us anything — try 'claim' or 'premium'"
          className="w-full rounded-full border border-ink/10 bg-white py-4 pl-14 pr-6 text-[15px] shadow-sm outline-none"
        />
      </div>

      <div className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <p className="text-center text-stone-500 py-8">No matching questions found. Try a different keyword.</p>
        )}
        {filtered.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div
              key={faq.q}
              className={cn(
                "rounded-2xl border",
                isOpen ? "border-coral/30 bg-coral-light/40" : "border-ink/[0.07] bg-paper"
              )}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-ink">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-coral",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
              <div className={cn(isOpen ? "block" : "hidden")}>
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-[15px] leading-relaxed text-stone-700">{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
