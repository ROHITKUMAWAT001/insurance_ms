import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FAQAccordion } from "./FAQAccordion";

export function FAQSection() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-28">
      <div className="max-w-xl mx-auto text-center mb-14">
        <p className="text-sm font-semibold text-coral mb-3 tracking-wide uppercase">Common questions</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink mb-4">
          Frequently asked questions
        </h2>
        <p className="text-stone-600">
          Can't find your answer?{" "}
          <Link href="/contact" className="text-coral font-semibold inline-flex items-center gap-1">
            Talk to us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </p>
      </div>
      <div>
        <FAQAccordion />
      </div>
    </section>
  );
}
