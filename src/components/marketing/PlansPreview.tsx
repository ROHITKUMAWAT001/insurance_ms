import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { PLAN_PRESETS, POLICY_TYPE_LABELS } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";

const PLAN_SCENES: Record<string, string> = {
  HEALTH: "health-checkup-scene-16x9",
  VEHICLE: "road-trip-vehicle-16x9",
  HOME: "cozy-home-protection-16x9",
  TRAVEL: "airport-travel-scene-16x9",
};

export function PlansPreview() {
  const plans = Object.entries(PLAN_PRESETS).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-xl mx-auto text-center mb-16">
        <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Plans & pricing</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-4">
          Coverage for whatever life brings
        </h2>
        <p className="text-stone-600">
          Transparent premiums, real coverage limits — no fine-print surprises.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {plans.map(([type, plan]) => {
          const scene = PLAN_SCENES[type];
          return (
            <div key={type} className="rounded-3xl border border-ink/[0.06] bg-paper h-full flex flex-col overflow-hidden">
                {scene && (
                  <div className="relative h-36 overflow-hidden">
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
                <p className="text-stone-600 text-[15px] leading-relaxed mb-6 flex-1">{plan.blurb}</p>
                <div className="flex items-end gap-2 mb-1">
                  <span className="font-display text-4xl font-semibold text-ink">
                    {formatCurrency(plan.basePremium)}
                  </span>
                  <span className="text-stone-500 text-sm mb-1">/ year</span>
                </div>
                <p className="text-xs text-stone-500 mb-6">
                  Coverage up to {formatCurrency(plan.baseCoverage)}
                </p>
                <LinkButton href="/policies" variant="outline" size="sm" className="w-full">
                  See details
                </LinkButton>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          href="/policies"
          className="inline-flex items-center gap-2 font-semibold text-ink hover:text-coral"
        >
          View all plans & pricing
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
