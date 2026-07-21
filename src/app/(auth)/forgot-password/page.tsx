"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }
      setSent(true);
    } catch {
      setError("Failed to send request");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="text-center">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-success text-white flex items-center justify-center mb-5">
          <CheckCircle className="h-6 w-6" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">Check your email</h1>
        <p className="text-stone-600 mb-8">If an account exists for {email}, we've sent a reset link.</p>
        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-coral">
          <ArrowLeft className="h-4 w-4" /> Back to login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-stone-600 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to login
      </Link>
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">Reset password</h1>
      <p className="text-stone-600 mb-8">Enter your email and we'll send you a reset link.</p>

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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={loading} className="w-full">
          <ButtonSpinnerLabel loading={loading}>
            {loading ? "Sending" : (
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4" /> Send reset link
              </span>
            )}
          </ButtonSpinnerLabel>
        </Button>
      </form>
    </div>
  );
}
