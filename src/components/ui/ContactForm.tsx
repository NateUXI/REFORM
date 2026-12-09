"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "sent" | "error";

const field = "w-full rounded-tile border border-reform-border bg-reform-black/60 px-4 py-3 text-base font-semibold text-reform-white placeholder:text-reform-white/40 focus-visible:border-reform-blue focus-visible:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface-panel flex flex-col gap-4 rounded-card p-6 shadow-[0_10px_65px_-9px_rgb(0_0_0/0.4)] md:p-8">
      <label className="flex flex-col gap-2 text-sm font-black uppercase">
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} placeholder="Your name" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-black uppercase">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} placeholder="you@example.com" />
      </label>
      <label className="flex flex-col gap-2 text-sm font-black uppercase">
        Topic
        <select name="topic" className={field} defaultValue="Question">
          <option>Question</option>
          <option>Bug report</option>
          <option>Feature suggestion</option>
          <option>Other</option>
        </select>
      </label>
      <label className="flex flex-col gap-2 text-sm font-black uppercase">
        Message
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={`${field} resize-y`} placeholder="Tell us what’s on your mind" />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button type="submit" disabled={status === "sending"} className="inline-flex h-12 items-center justify-center rounded-pill bg-brand-gradient text-base font-black uppercase text-reform-white transition-[filter,scale] duration-200 hover:brightness-125 active:scale-95 disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" aria-live="polite" className="min-h-6 text-sm font-semibold">
        {status === "sent" && "Thanks! Your message was sent."}
        {status === "error" && "Something went wrong. Please try again or email us directly."}
      </p>
    </form>
  );
}
