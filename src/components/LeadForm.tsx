"use client";

import { useState } from "react";
import { Mail, Phone, Send, User } from "lucide-react";

interface LeadFormProps {
  idPrefix: string;
  successMessage?: string;
}

export default function LeadForm({ idPrefix, successMessage }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p className="py-4 text-center text-sm font-semibold text-zinc-800">
        {successMessage || "Thank you! Our team will get back to you shortly."}
      </p>
    );
  }

  return (
    <>
      <form
        className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3">
          <User size={20} className="shrink-0 text-[var(--accent)]" aria-hidden />
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none placeholder:text-zinc-400"
          />
        </div>
        <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3">
          <Phone size={20} className="shrink-0 text-[var(--accent)]" aria-hidden />
          <input
            type="tel"
            name="mobile"
            required
            inputMode="tel"
            pattern="(?:\+91[\s-]?)?[6-9][0-9]{9}"
            title="Enter a valid Indian mobile number."
            placeholder="Mobile Number"
            className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none placeholder:text-zinc-400"
          />
        </div>
        <div className="flex items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-3">
          <Mail size={20} className="shrink-0 text-[var(--accent)]" aria-hidden />
          <input
            type="email"
            name="email"
            required
            pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
            title="Enter a valid email address."
            placeholder="Email Address"
            className="w-full bg-transparent text-sm font-medium text-zinc-900 outline-none placeholder:text-zinc-400"
          />
        </div>
        <button
          type="submit"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.5px] text-white transition hover:bg-[var(--accent-hover)] md:gap-2 md:px-7 md:py-3.5 md:text-sm md:tracking-[1px]"
        >
          <Send size={16} aria-hidden />
          Enquire Now
        </button>
      </form>
      <div className="mt-1 flex items-start justify-center gap-3">
        <input
          id={`lead-consent-${idPrefix}`}
          type="checkbox"
          defaultChecked
          className="mt-1 accent-[var(--accent)]"
        />
        <label
          htmlFor={`lead-consent-${idPrefix}`}
          className="text-xs leading-relaxed text-zinc-500"
        >
          I agree to the{" "}
          <a
            href="https://www.casagrand.co.in/new-privacy-policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-zinc-900 hover:underline"
          >
            Privacy Policy
          </a>{" "}
          and authorize Casagrand to contact me.
        </label>
      </div>
    </>
  );
}
