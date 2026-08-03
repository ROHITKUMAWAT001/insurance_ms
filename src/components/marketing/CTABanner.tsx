import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function CTABanner() {
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20 sm:pb-28">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-navy px-8 py-16 sm:px-16 sm:py-20 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(242,103,60,0.18)_0%,_transparent_60%)]" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cream mb-4 max-w-xl mx-auto">
              Ready to simplify your insurance?
            </h2>
            <p className="text-cream/60 max-w-md mx-auto mb-8">
              Join thousands of customers and agents managing policies the calm way.
            </p>
            <LinkButton href="/signup" size="lg">
              Create your free account
              <ArrowRight className="h-4 w-4" />
            </LinkButton>
          </div>
        </div>
    </section>
  );
}
