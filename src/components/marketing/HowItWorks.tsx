import { FileCheck2, FileText, ShieldPlus, UserPlus } from "lucide-react";

const STEPS = [
  {
    icon: UserPlus,
    title: "Register",
    desc: "Create your account in under a minute — as a customer or through your agent.",
  },
  {
    icon: ShieldPlus,
    title: "Get a policy",
    desc: "Choose a plan or have your agent set one up with the right coverage for you.",
  },
  {
    icon: FileText,
    title: "Pay & manage",
    desc: "Pay premiums, download documents, and keep everything organised in one view.",
  },
  {
    icon: FileCheck2,
    title: "Claim with ease",
    desc: "Submit claims with documents attached and track approval status live.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-sand-100/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Simple by design</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">How Coverly works</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="rounded-3xl bg-paper border border-ink/[0.06] p-7 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-9 w-9 rounded-full bg-navy text-cream items-center justify-center text-sm font-semibold font-display">
                    {i + 1}
                  </span>
                  <div className="h-10 w-10 rounded-xl bg-gold-light flex items-center justify-center text-stone-700">
                    <step.icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-[15px] text-stone-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
