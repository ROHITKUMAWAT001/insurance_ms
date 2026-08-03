import Image from "next/image";

const FEATURES = [
  {
    icon: "secure-login",
    title: "Policy Management",
    desc: "Create, renew, or cancel policies with clear status tracking from day one.",
  },
  {
    icon: "document-verified",
    title: "Effortless Claims",
    desc: "Submit claims with supporting documents and track every step to resolution.",
  },
  {
    icon: "fast-payout",
    title: "Premium Tracking",
    desc: "Never miss a due date — see history, upcoming dues and overdue alerts at a glance.",
  },
  {
    icon: "notification-bell",
    title: "Document Vault",
    desc: "Upload, store and download identity and policy documents securely.",
  },
  {
    icon: "customer-support",
    title: "Role-based Access",
    desc: "Purpose-built dashboards for customers, agents and administrators.",
  },
  {
    icon: "growth-chart",
    title: "Live Reports",
    desc: "Monitor claim statistics, premium collection and business growth in real time.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-xl mx-auto text-center mb-16">
        <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Everything in one place</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
          Built for the whole insurance journey
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURES.map((f) => (
          <div key={f.title} className="h-full rounded-3xl border border-ink/[0.06] bg-paper p-7">
              <div className="h-12 w-12 rounded-2xl bg-coral-light flex items-center justify-center mb-5 overflow-hidden">
                <Image
                  src={`/visuals/1x1/icon-${f.icon}.png`}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink mb-2">{f.title}</h3>
              <p className="text-[15px] text-stone-600 leading-relaxed">{f.desc}</p>
            </div>
        ))}
      </div>
    </section>
  );
}
