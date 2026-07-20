import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";

const VALUES = [
  {
    icon: "handshake-trust",
    title: "Calm over chaos",
    desc: "Insurance is stressful enough — our job is to remove friction, not add forms.",
  },
  {
    icon: "secure-login",
    title: "Radical transparency",
    desc: "Clear premiums, clear coverage limits, clear claim status. No fine print traps.",
  },
  {
    icon: "family-plan",
    title: "Built for real people",
    desc: "Customers, agents and admins each get a workflow shaped around how they actually work.",
  },
  {
    icon: "24-7-support",
    title: "Human, not robotic",
    desc: "Warm design and plain language — technology that feels like it's on your side.",
  },
];

const TEAM = [
  { name: "Ira Kapoor", role: "Founder & CEO", seed: "ira" },
  { name: "Devansh Mehta", role: "Head of Product", seed: "devansh" },
  { name: "Sana Qureshi", role: "Head of Claims", seed: "sana" },
  { name: "Arjun Bedi", role: "Engineering Lead", seed: "arjun" },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-coral-light)_0%,_transparent_55%)]" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 text-center">
            <p className="text-sm font-semibold text-coral mb-4 tracking-wide uppercase">About Coverly</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-6 leading-tight">
              We think insurance should feel like a promise kept — not paperwork endured.
            </h1>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto leading-relaxed">
              Coverly started as an internship project reimagining how insurance
              companies manage policies, claims and customers — and grew into a
              full platform built around one idea: technology should make a
              stressful moment calmer, not harder.
            </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <div className="rounded-[2.5rem] bg-paper border border-ink/[0.06] p-8 sm:p-14 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-4">Our story</h2>
              <p className="text-stone-600 leading-relaxed mb-4">
                Traditional insurance workflows are buried in paperwork, long
                approval cycles, and disconnected systems. We set out to build
                a single, centralized platform where customers, agents, and
                administrators could manage the entire policy lifecycle —
                from registration to claim settlement — without the friction.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Today, Coverly helps thousands of policyholders track premiums,
                file claims, and store documents, while giving agents and
                admins the visibility they need to run the business smoothly.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/visuals/1x1/icon-handshake-trust.png"
                alt="Illustration representing trust and document management"
                width={480}
                height={480}
                className="w-full h-auto rounded-3xl"
              />
            </div>
          </div>
      </section>

      <section className="bg-sand-100/70 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-xl mx-auto text-center mb-14">
            <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">What we stand for</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">Our values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
                <div key={v.icon} className="rounded-3xl bg-paper border border-ink/[0.06] p-7 h-full">
                  <div className="h-11 w-11 rounded-2xl bg-coral-light flex items-center justify-center mb-5 overflow-hidden">
                    <Image
                      src={`/visuals/1x1/icon-${v.icon}.png`}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-ink mb-2">{v.title}</h3>
                  <p className="text-[15px] text-stone-600 leading-relaxed">{v.desc}</p>
          </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="max-w-xl mx-auto text-center mb-14">
          <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">The people behind it</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">Meet the team</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member) => (
            <div key={member.name} className="rounded-3xl bg-paper border border-ink/[0.06] p-7 text-center">
              <div className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-coral to-gold flex items-center justify-center text-white text-2xl font-display font-semibold mb-4">
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="font-semibold text-ink">{member.name}</h3>
              <p className="text-sm text-stone-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-24 text-center">
        <div className="rounded-[2.5rem] bg-navy px-8 py-14 sm:py-16">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-cream mb-6">
              Want to see Coverly in action?
            </h2>
            <LinkButton href="/signup" size="lg">
              Create your free account
            </LinkButton>
          </div>
      </section>
    </>
  );
}
