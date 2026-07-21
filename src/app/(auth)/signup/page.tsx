"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, UserPlus, Check } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";
import { cn } from "@/lib/utils";

export default function SignupPage() {
  const router = useRouter();
  const { push } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState<"CUSTOMER" | "AGENT">("CUSTOMER");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Signup failed");
        setLoading(false);
        return;
      }
      push("success", `Welcome to Coverly, ${data.user.name.split(" ")[0]}!`);
      const dest = role === "AGENT" ? "/agent" : "/dashboard";
      router.push(dest);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">Create your account</h1>
      <p className="text-stone-600 mb-7">Join Coverly in under a minute.</p>

      <div className="grid grid-cols-2 gap-3 mb-7">
        <RoleTab active={role === "CUSTOMER"} onClick={() => setRole("CUSTOMER")} title="Customer" desc="Manage my policies & claims" />
        <RoleTab active={role === "AGENT"} onClick={() => setRole("AGENT")} title="Agent" desc="Manage customer policies" />
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Full name"
          placeholder="Jane Doe"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          label="Email address"
          type="email"
          placeholder="you@email.com"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Input
          label="Phone number"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 6 characters"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-4 top-[38px] text-stone-500 hover:text-ink"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          <ButtonSpinnerLabel loading={loading}>
            {loading ? "Creating account" : (
              <span className="inline-flex items-center gap-2">
                <UserPlus className="h-4 w-4" /> Create account
              </span>
            )}
          </ButtonSpinnerLabel>
        </Button>
      </form>

      <p className="text-center text-sm text-stone-600 mt-7">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-coral hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}

function RoleTab({ active, onClick, title, desc }: { active: boolean; onClick: () => void; title: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative text-left rounded-2xl border p-4",
        active ? "border-coral bg-coral-light/50" : "border-ink/10 bg-white hover:border-ink/20"
      )}
    >
      {active && (
        <span className="absolute top-3 right-3 h-5 w-5 rounded-full bg-coral text-white flex items-center justify-center">
          <Check className="h-3 w-3" />
        </span>
      )}
      <p className="font-semibold text-ink text-sm">{title}</p>
      <p className="text-xs text-stone-500 mt-0.5">{desc}</p>
    </button>
  );
}
