import Image from "next/image";
import { Check } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { PLAN_PRESETS, POLICY_TYPE_LABELS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

const PLAN_SCENES: Record<string, string> = {
  HEALTH: "health-checkup-scene-16x9",
  VEHICLE: "road-trip-vehicle-16x9",
  HOME: "cozy-home-protection-16x9",
  TRAVEL: "airport-travel-scene-16x9",
};

const PLAN_FEATURES: Record<string, string[]> = {
  HEALTH: [
    "Cashless hospitalisation at 6,000+ network hospitals",
    "Pre & post hospitalisation expenses covered",
    "Annual health checkup included",
    "No claim bonus up to 50%",
  ],
  LIFE: [
    "Lump-sum payout to nominee",
    "Optional accidental death benefit",
    "Tax benefits under 80C & 10(10D)",
    "Flexible premium payment terms",
  ],
  VEHICLE: [
    "Own damage + third-party liability",
    "24/7 roadside assistance",
    "Zero depreciation add-on available",
    "Cashless garage network",
  ],
  HOME: [
    "Structure & contents covered",
    "Natural disaster & fire protection",
    "Burglary and theft coverage",
    "Temporary accommodation support",
  ],
  TRAVEL: [
    "Trip cancellation & delay coverage",
    "Emergency medical treatment abroad",
    "Lost baggage & passport assistance",
    "Coverage from single trip to annual multi-trip",
  ],
};

export default function PoliciesPage() {
  const plans = Object.entries(PLAN_PRESETS);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-gold-light)_0%,_transparent_55%)]" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 pt-16 pb-10 sm:pt-24 text-center">
            <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Plans & pricing</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-4">
              Coverage for whatever life brings
            </h1>
            <p className="text-stone-600 text-lg">
              Five plan types, transparent premiums, and real coverage limits. Pick one to get started, or have an agent set one up for you.
            </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map(([type, plan], i) => {
            const scene = PLAN_SCENES[type];
            const features = PLAN_FEATURES[type] || [];
            return (
              <div key={type} className="rounded-3xl border border-ink/[0.06] bg-paper h-full flex flex-col overflow-hidden">
                  {scene && (
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={`/visuals/16x9/${scene}.png`}
                        alt=""
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-8 flex flex-col flex-1">
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-sand-200 px-3 py-1 text-xs font-semibold text-stone-700 mb-6">
                    {POLICY_TYPE_LABELS[type]}
                  </span>
                  <p className="text-stone-600 text-[15px] leading-relaxed mb-6">{plan.blurb}</p>

                  <div className="flex items-end gap-2 mb-1">
                    <span className="font-display text-4xl font-semibold text-ink">
                      {formatCurrency(plan.basePremium)}
                    </span>
                    <span className="text-stone-500 text-sm mb-1">/ year</span>
                  </div>
                  <p className="text-xs text-stone-500 mb-6">
                    Coverage up to {formatCurrency(plan.baseCoverage)}
                  </p>

                  <ul className="flex flex-col gap-2.5 mb-8 flex-1">
                    {features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-stone-700">
                        <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <LinkButton href="/signup" className="w-full">
                    Get this plan
                  </LinkButton>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
