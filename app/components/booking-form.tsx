"use client";

import { WHATSAPP } from "../data";

const field =
  "h-12 w-full border-0 border-b border-ivory/20 bg-transparent px-0 text-base text-ivory placeholder:text-ivory/40 transition-colors duration-200 ease-soft hover:border-ivory/40 focus:border-camel focus:outline-none";

/** Writes the request into a WhatsApp message, ready for the client to send. */
export function BookingForm({ services }: { services: string[] }) {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Hi Angel, this is ${data.get("name")}.`,
      `I'd like to book: ${data.get("service")}.`,
      data.get("when") ? `Preferred time: ${data.get("when")}.` : "",
      data.get("message") ? String(data.get("message")) : "",
    ].filter(Boolean);
    window.open(`${WHATSAPP}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="grid gap-1">
          <span className="label text-ivory/55">First name</span>
          <input name="name" required autoComplete="given-name" className={field} />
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
      <label className="grid gap-1">
        <span className="label text-ivory/55">Preferred day and time</span>
        <input name="when" placeholder="Saturday morning" className={field} />
      </label>
      <label className="grid gap-1">
        <span className="label text-ivory/55">Anything Angel should know</span>
        <textarea
          name="message"
          rows={3}
          placeholder="Style, length, a photo you'll send"
          className={`${field} h-auto resize-none py-3`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-camel px-8 text-[15px] font-medium text-char transition-[background-color,transform] duration-200 ease-soft hover:bg-ivory active:scale-[0.98]"
        >
          Send on WhatsApp
          <Arrow className="transition-transform duration-300 ease-soft group-hover:translate-x-1" />
        </button>
        <p className="text-sm text-ivory/55">Opens WhatsApp with your message ready to send</p>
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
