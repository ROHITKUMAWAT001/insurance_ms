import Link from "next/link";
import { ShieldHalf, AtSign, Globe, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-cream/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white">
              <ShieldHalf className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-semibold text-cream">Coverly</span>
          </Link>
          <p className="text-sm text-cream/60 max-w-xs leading-relaxed">
            A calmer way to manage insurance — policies, claims, premiums and
            documents, all in one confident place.
          </p>
          <div className="flex gap-3 mt-5">
            {[Send, Globe, AtSign].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 hover:bg-cream/20"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Product"
          links={[
            { href: "/policies", label: "Plans & Pricing" },
            { href: "/#features", label: "Features" },
            { href: "/#how-it-works", label: "How it works" },
            { href: "/#testimonials", label: "Testimonials" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { href: "/about", label: "About us" },
            { href: "/contact", label: "Contact" },
            { href: "/faq", label: "FAQ" },
          ]}
        />
        <FooterCol
          title="Account"
          links={[
            { href: "/login", label: "Log in" },
            { href: "/signup", label: "Create account" },
          ]}
        />
      </div>
      <div className="border-t border-cream/10 py-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Coverly Insurance Pvt. Ltd. All rights reserved.</p>
          <p>Made for demonstration purposes • Not a real insurer</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-cream mb-4">{title}</h4>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-cream/60 hover:text-cream">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
