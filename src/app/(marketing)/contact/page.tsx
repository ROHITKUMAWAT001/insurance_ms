import { ContactForm, ContactInfoCards } from "@/components/marketing/ContactForm";

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--color-gold-light)_0%,_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-xl mb-14">
          <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Get in touch</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink mb-4">We're here to help</h1>
          <p className="text-stone-600 text-lg">
            Questions about a policy, a claim, or just exploring Coverly for your team? Send us a note.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8">
          <div>
            <ContactInfoCards />
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
