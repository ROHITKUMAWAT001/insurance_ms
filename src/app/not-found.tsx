import Link from "next/link";
import { ShieldHalf } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-24 text-center bg-cream min-h-screen">
      <Link href="/" className="flex items-center gap-2 mb-10">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-cream">
          <ShieldHalf className="h-5 w-5" />
        </span>
        <span className="font-display text-xl font-semibold text-ink">Coverly</span>
      </Link>
      <p className="font-display text-7xl sm:text-8xl font-semibold text-coral mb-4">404</p>
      <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-3">Page not found</h1>
      <p className="text-stone-600 max-w-sm mb-8">
        The page you're looking for doesn't exist or may have been moved.
      </p>
      <LinkButton href="/">Back to home</LinkButton>
    </div>
  );
}
