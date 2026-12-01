"use client";

import { useState } from "react";
import { WEB3FORMS_KEY } from "../data";

const field =
  "h-12 w-full border-0 border-b border-ivory/20 bg-transparent px-0 text-base text-ivory placeholder:text-ivory/40 transition-colors duration-200 ease-soft hover:border-ivory/40 focus:border-camel focus:outline-none";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

/** Sends the booking request by email through Web3Forms. */
export function BookingForm({ services }: { services: string[] }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `New booking request: ${data.get("service")} (${data.get("name")})`);
    data.append("from_name", "AngelB Beauty Studio website");

    setStatus({ state: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus({ state: "sent" });
        form.reset();
      } else {
        setStatus({ state: "error", message: json.message });
      }
    } catch {
      setStatus({ state: "error" });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8">
      {/* Spam trap: people never see or fill this, bots do */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="label text-ivory/55">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="grid gap-1">
          <span className="label text-ivory/55">Service</span>
          <select name="service" required defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled className="text-char">
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s} className="text-char">
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="label text-ivory/55">Phone</span>
          <input name="phone" type="tel" required autoComplete="tel" className={field} />
        </label>
        <label className="grid gap-1">
          <span className="label text-ivory/55">Email (optional)</span>
          <input name="email" type="email" autoComplete="email" className={field} />
        </label>
      </div>
      <label className="grid gap-1">
        <span className="label text-ivory/55">Preferred day and time</span>
        <input name="preferred_time" placeholder="Saturday morning" className={field} />
      </label>
      <label className="grid gap-1">
        <span className="label text-ivory/55">Anything Angel should know</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Style, length, anything else"
          className={`${field} h-auto resize-none py-3`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={status.state === "sending"}
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-camel px-8 text-[15px] font-medium text-char transition-[background-color,transform,opacity] duration-200 ease-soft hover:bg-ivory active:scale-[0.98] disabled:opacity-60"
        >
          {status.state === "sending" ? "Sending…" : "Send request"}
          <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
        </button>
        <p className="text-sm text-ivory/55" role="status" aria-live="polite">
          {status.state === "sent" && (
            <span className="text-camel">Thank you. Angel will be in touch to confirm your appointment.</span>
          )}
          {status.state === "error" && (
            <span className="text-ivory">
              Sorry, that didn&apos;t send{status.message ? ` (${status.message})` : ""}. Please call or WhatsApp Angel
              instead.
            </span>
          )}
          {(status.state === "idle" || status.state === "sending") && "Angel will get back to you to confirm"}
        </p>
      </div>
    </form>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
