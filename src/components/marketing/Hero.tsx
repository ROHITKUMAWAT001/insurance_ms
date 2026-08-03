import Link from "next/link";
import Image from "next/image";
import { ArrowRight, PlayCircle, ShieldCheck, Star } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/visuals/16x9/hero-family-protection-16x9.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-cream/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-ink/[0.06] px-4 py-1.5 text-xs font-semibold text-stone-700 mb-6">
            <ShieldCheck className="h-3.5 w-3.5 text-coral" />
            Trusted by 12,000+ policyholders
          </div>
          <h1 className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] font-semibold text-ink mb-6">
            Insurance that feels
            <br />
            <span className="italic text-coral">calm</span>, not complicated.
          </h1>
          <p className="text-lg text-stone-700 leading-relaxed max-w-md mb-8">
            Manage policies, file claims, track premiums and store documents —
            all from one warm, uncluttered dashboard built for customers,
            agents, and admins alike.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <LinkButton href="/signup" size="lg">
              Get covered now
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <Link
              href="/#how-it-works"
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink hover:text-coral"
            >
              <PlayCircle className="h-5 w-5" />
              See how it works
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex -space-x-3">
              {["A", "R", "M", "P"].map((letter, i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-cream bg-gradient-to-br from-coral to-gold flex items-center justify-center text-white text-sm font-semibold"
                >
                  {letter}
                </div>
              ))}
            </div>
            <div>
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">4.9 from 2,300+ reviews</p>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-coral-light via-gold-light to-transparent blur-2xl opacity-70" />
            <div className="relative">
              <Image
                src="/images/hero-illustration.png"
                alt="Illustration of a traveler protected by an insurance shield umbrella"
                width={600}
                height={720}
                className="relative w-full h-auto drop-shadow-xl"
                priority
              />
            </div>

            <div className="absolute -left-6 bottom-10 rounded-2xl bg-paper shadow-lg shadow-ink/10 px-4 py-3 border border-ink/[0.06] hidden sm:block">
              <p className="text-[11px] text-stone-500 font-medium">Claim approved</p>
              <p className="font-display text-lg font-semibold text-success">₹48,000</p>
            </div>
            <div className="absolute -right-2 top-8 rounded-2xl bg-paper shadow-lg shadow-ink/10 px-4 py-3 border border-ink/[0.06] hidden sm:block">
              <p className="text-[11px] text-stone-500 font-medium">Policy status</p>
              <p className="font-display text-sm font-semibold text-ink">🟢 Active</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
