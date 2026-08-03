"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ButtonSpinnerLabel } from "@/components/ui/Loaders";
import { useToast } from "@/components/ui/Toast";

export function ContactForm() {
  const { push } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setSent(true);
      push("success", "Message sent! Our team will get back to you within 24 hours.");
    } catch {
      push("error", "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-3xl border border-success/20 bg-success-bg p-10 text-center">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-success text-white flex items-center justify-center mb-5">
          <Send className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-semibold text-ink mb-2">Message received</h3>
        <p className="text-stone-600">Thanks for reaching out — we'll be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-ink/[0.06] bg-paper p-8 flex flex-col gap-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <Input label="Full name" name="name" placeholder="Jane Doe" required />
        <Input label="Email address" name="email" type="email" placeholder="jane@email.com" required />
      </div>
      <Input label="Subject" name="subject" placeholder="How can we help?" required />
      <Textarea label="Message" name="message" placeholder="Tell us a little more…" required />
      <Button type="submit" size="lg" disabled={loading} className="self-start">
        <ButtonSpinnerLabel loading={loading}>{loading ? "Sending" : "Send message"}</ButtonSpinnerLabel>
      </Button>
    </form>
  );
}

export function ContactInfoCards() {
  const items = [
    { icon: Mail, label: "Email us", value: "support@coverly.app" },
    { icon: Phone, label: "Call us", value: "+91 98765 43210" },
    { icon: MapPin, label: "Visit us", value: "Jaipur, Rajasthan, India" },
  ];
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-4 rounded-2xl bg-paper border border-ink/[0.06] p-5">
          <div className="h-11 w-11 rounded-2xl bg-coral-light text-coral-dark flex items-center justify-center shrink-0">
            <item.icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-stone-500 font-medium">{item.label}</p>
            <p className="font-semibold text-ink">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
