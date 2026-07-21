import Link from "next/link";
import Image from "next/image";
import { ShieldHalf } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 grid lg:grid-cols-2 min-h-screen">
      <div className="relative hidden lg:flex flex-col justify-between bg-navy px-12 py-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(242,103,60,0.15)_0%,_transparent_60%)]" />
        <Link href="/" className="relative flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white">
            <ShieldHalf className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-semibold text-cream">Coverly</span>
        </Link>

        <div className="relative flex flex-col items-center">
          <Image
            src="/visuals/16x9/onboarding-welcome-16x9.png"
            alt="Two characters shaking hands — welcome to Coverly"
            width={540}
            height={304}
            className="w-full max-w-lg h-auto rounded-2xl"
          />
        </div>

        <blockquote className="relative text-cream/70 text-sm max-w-sm">
          "Renewing my policy took less than two minutes — Coverly just gets out of your way."
          <footer className="mt-2 font-semibold text-cream/90">— Meera Iyer, Customer</footer>
        </blockquote>
      </div>

      <div className="flex flex-col items-center justify-center px-5 py-12 sm:px-10 bg-cream">
        <div className="w-full max-w-md">
          <Link href="/" className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-cream">
              <ShieldHalf className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-semibold text-ink">Coverly</span>
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
