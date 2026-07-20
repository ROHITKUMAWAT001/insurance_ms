import { FAQAccordion } from "@/components/marketing/FAQAccordion";
import { LinkButton } from "@/components/ui/Button";

export default function FAQPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--color-coral-light)_0%,_transparent_55%)]" />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 pt-16 pb-6 sm:pt-24 text-center">
            <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Support center</p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-4">Ask us anything</h1>
            <p className="text-stone-600 text-lg">
              Answers to the questions we hear most about policies, claims and payments.
            </p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-16">
        <FAQAccordion />
      </section>
      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24 text-center">
        <div className="rounded-3xl bg-sand-100 border border-ink/[0.06] p-10">
            <h2 className="font-display text-2xl font-semibold text-ink mb-3">Still stuck?</h2>
            <p className="text-stone-600 mb-6">Our support team typically replies within a few hours.</p>
            <LinkButton href="/contact">Contact support</LinkButton>
          </div>
      </section>
    </>
  );
}
