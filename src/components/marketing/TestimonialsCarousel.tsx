"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    name: "Ananya Rao",
    role: "Customer · Health Plan",
    quote:
      "I filed a hospitalisation claim from my phone at 11pm and had it approved in three days. No paperwork, no waiting on hold — genuinely painless.",
    avatarSeed: "ananya",
  },
  {
    name: "Vikram Shah",
    role: "Insurance Agent",
    quote:
      "Verifying documents and approving claims used to eat my whole morning. Now it's a queue I clear over coffee. The dashboard just makes sense.",
    avatarSeed: "vikram",
  },
  {
    name: "Meera Iyer",
    role: "Customer · Vehicle Plan",
    quote:
      "Renewing my car policy took less than two minutes. I got a reminder a week before expiry so I never even had to think about it.",
    avatarSeed: "meera",
  },
  {
    name: "Rohit Malhotra",
    role: "Branch Administrator",
    quote:
      "The reports dashboard gives me monthly premium collection and claim ratios at a glance — I used to build this manually in spreadsheets.",
    avatarSeed: "rohit",
  },
  {
    name: "Priya Nair",
    role: "Customer · Travel Plan",
    quote:
      "Bought a travel policy the night before my flight, uploaded my documents from the airport lounge. Coverly's calm design actually made a stressful week easier.",
    avatarSeed: "priya",
  },
];

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-3xl">
        <div
          className="flex"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="w-full shrink-0 px-2">
              <div className="rounded-3xl bg-paper border border-ink/[0.06] p-8 sm:p-12 text-center shadow-sm">
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-display text-xl sm:text-2xl leading-snug text-ink mb-8">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-coral to-gold flex items-center justify-center text-white font-semibold">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-ink text-sm">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          onClick={prev}
          className="h-10 w-10 flex items-center justify-center rounded-full border border-ink/10 text-ink"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full",
                i === index ? "w-6 bg-coral" : "w-2 bg-ink/15"
              )}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="h-10 w-10 flex items-center justify-center rounded-full border border-ink/10 text-ink"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="text-center text-xs text-stone-500 mt-3">Swipe or use the arrows for more stories</p>
    </div>
  );
}
