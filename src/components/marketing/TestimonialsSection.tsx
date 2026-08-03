import { TestimonialsCarousel } from "./TestimonialsCarousel";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-sand-100/70 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-xl mx-auto text-center mb-16">
          <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Loved by our users</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink">
            Stories from customers and agents
          </h2>
        </div>
        <div>
          <TestimonialsCarousel />
        </div>
      </div>
    </section>
  );
}
