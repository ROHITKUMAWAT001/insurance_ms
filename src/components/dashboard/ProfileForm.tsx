"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";
import { initials } from "@/lib/utils";
import { Lock, Eye, EyeOff } from "lucide-react";

type Profile = {
  name: string;
  email: string;
  role: string;
  phone?: string | null;
  address?: string | null;
  dob?: string | null;
};

export function ProfileForm({ profile }: { profile: Profile }) {
  const [form, setForm] = useState({
    name: profile.name,
    phone: profile.phone || "",
    address: profile.address || "",
    dob: profile.dob ? profile.dob.split("T")[0] : "",
  });
  const [loading, setLoading] = useState(false);
  const { push } = useToast();
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        push("error", data.error || "Failed to update profile");
      } else {
        push("success", "Profile updated successfully");
        router.refresh();
      }
    } catch {
      push("error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const roleLabel: Record<string, string> = { ADMIN: "Administrator", AGENT: "Insurance Agent", CUSTOMER: "Customer" };

function PasswordChangeForm() {
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { push } = useToast();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (form.newPassword.length < 8) { setError("New password must be at least 8 characters"); return; }
    if (form.newPassword !== form.confirmPassword) { setError("Passwords do not match"); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: form.currentPassword, newPassword: form.newPassword }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to change password"); return; }
      push("success", "Password changed successfully");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function pwInput(label: string, field: "currentPassword" | "newPassword" | "confirmPassword", showField: "current" | "new" | "confirm") {
    return (
      <div className="relative">
        <Input
          label={label}
          type={show[showField] ? "text" : "password"}
          value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          required
        />
        <button type="button" onClick={() => setShow({ ...show, [showField]: !show[showField] })}
          className="absolute right-4 top-[38px] text-stone-500" tabIndex={-1}>
          {show[showField] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {error && <div className="rounded-xl bg-danger-bg border border-danger/20 px-4 py-3 text-sm font-medium text-danger">{error}</div>}
      {pwInput("Current password", "currentPassword", "current")}
      {pwInput("New password", "newPassword", "new")}
      {pwInput("Confirm new password", "confirmPassword", "confirm")}
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={loading}>
          <ButtonSpinnerLabel loading={loading}>{loading ? "Updating" : "Update password"}</ButtonSpinnerLabel>
        </Button>
      </div>
    </form>
  );
}

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <Card className="p-8 flex flex-col items-center text-center h-fit">
        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-coral to-gold flex items-center justify-center text-white text-3xl font-display font-semibold mb-4">
          {initials(profile.name)}
        </div>
        <h2 className="font-display text-xl font-semibold text-ink">{profile.name}</h2>
        <p className="text-sm text-stone-500">{roleLabel[profile.role]}</p>
        <p className="text-sm text-stone-500 mt-1">{profile.email}</p>
      </Card>

      <div className="lg:col-span-2 flex flex-col gap-6">
        <Card className="p-8">
          <h2 className="font-display text-lg font-semibold text-ink mb-6">Personal information</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <Input label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <Input label="Email address" value={profile.email} disabled />
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <Input label="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <Input label="Date of birth" type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
            </div>
            <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={loading}>
                <ButtonSpinnerLabel loading={loading}>{loading ? "Saving" : "Save changes"}</ButtonSpinnerLabel>
              </Button>
            </div>
          </form>
        </Card>

        <Card className="p-8">
          <h2 className="font-display text-lg font-semibold text-ink mb-6 flex items-center gap-2">
            <Lock className="h-5 w-5" /> Change password
          </h2>
          <PasswordChangeForm />
        </Card>
      </div>
    </div>
  );
}
