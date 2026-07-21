"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";

export default function LoginPage() {
  const router = useRouter();
  const { push } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rememberMe }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }
      push("success", `Welcome back, ${data.user.name.split(" ")[0]}!`);
      const dest = data.user.role === "ADMIN" ? "/admin" : data.user.role === "AGENT" ? "/agent" : "/dashboard";
      router.push(dest);
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  function fillDemo(role: "CUSTOMER" | "AGENT" | "ADMIN") {
    const creds = {
      CUSTOMER: { email: "customer@coverly.demo", password: "password123" },
      AGENT: { email: "agent@coverly.demo", password: "password123" },
      ADMIN: { email: "admin@coverly.demo", password: "password123" },
    };
    setForm(creds[role]);
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">Welcome back</h1>
      <p className="text-stone-600 mb-8">Log in to manage your policies, claims and payments.</p>

      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Email address"
          type="email"
          placeholder="you@email.com"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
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

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-stone-600">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="rounded border-ink/20 text-coral focus:ring-coral" />
            Remember me
          </label>
          <Link href="/forgot-password" className="font-semibold text-coral hover:underline">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          <ButtonSpinnerLabel loading={loading}>
            {loading ? "Logging in" : (
              <span className="inline-flex items-center gap-2">
                <LogIn className="h-4 w-4" /> Log in
              </span>
            )}
          </ButtonSpinnerLabel>
        </Button>
      </form>

      <div className="my-7 flex items-center gap-3">
        <div className="h-px flex-1 bg-ink/10" />
        <span className="text-xs font-semibold text-stone-500 uppercase tracking-wide">Try a demo account</span>
        <div className="h-px flex-1 bg-ink/10" />
      </div>

      <div className="grid grid-cols-3 gap-2 mb-8">
          <button onClick={() => fillDemo("CUSTOMER")} type="button" className="rounded-xl border border-ink/10 py-2.5 text-xs font-semibold text-ink hover:bg-ink/5">
          Customer
        </button>
        <button onClick={() => fillDemo("AGENT")} type="button" className="rounded-xl border border-ink/10 py-2.5 text-xs font-semibold text-ink hover:bg-ink/5">
          Agent
        </button>
        <button onClick={() => fillDemo("ADMIN")} type="button" className="rounded-xl border border-ink/10 py-2.5 text-xs font-semibold text-ink hover:bg-ink/5">
          Admin
        </button>
      </div>

      <p className="text-center text-sm text-stone-600">
        Don't have an account?{" "}
        <Link href="/signup" className="font-semibold text-coral hover:underline">
          Sign up for free
        </Link>
      </p>
    </div>
  );
}
