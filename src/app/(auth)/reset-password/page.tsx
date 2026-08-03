"use client";

import { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, Lock } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";

export default function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = use(searchParams);
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to reset password");
        setLoading(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="text-center">
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">Invalid link</h1>
        <p className="text-stone-600 mb-8">This reset link is invalid or has expired.</p>
        <Link href="/forgot-password" className="inline-flex items-center gap-2 text-sm font-semibold text-coral">
          <ArrowLeft className="h-4 w-4" /> Request a new reset link
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="text-center">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-success text-white flex items-center justify-center mb-5">
          <CheckCircle className="h-6 w-6" />
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink mb-2">Password reset</h1>
        <p className="text-stone-600 mb-8">Your password has been changed successfully.</p>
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
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">Set new password</h1>
      <p className="text-stone-600 mb-8">Enter your new password below.</p>

      {error && (
        <div className="mb-5 rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="New password"
          type="password"
          placeholder="Min. 6 characters"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Input
          label="Confirm new password"
          type="password"
          placeholder="Re-enter your password"
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
        <Button type="submit" size="lg" disabled={loading} className="w-full">
          <ButtonSpinnerLabel loading={loading}>
            {loading ? "Resetting" : (
              <span className="inline-flex items-center gap-2">
                <Lock className="h-4 w-4" /> Reset password
              </span>
            )}
          </ButtonSpinnerLabel>
        </Button>
      </form>
    </div>
  );
}
