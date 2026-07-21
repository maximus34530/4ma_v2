"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export default function EstateContactForm({
  title,
  lede,
  submitLabel,
}: {
  title: string;
  lede: string;
  submitLabel: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      project: String(data.get("project") || ""),
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="estate-form-panel" id="estate-contact">
      <div className="estate-form-title">{title}</div>
      <p className="estate-form-lede">{lede}</p>
      <form className="estate-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full name" autoComplete="name" required />
        <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" required />
        <input name="email" type="email" placeholder="Email" autoComplete="email" required />
        <select name="project" defaultValue="New custom home">
          <option>New custom home</option>
          <option>Remodel / addition</option>
          <option>Commercial build</option>
        </select>
        <button type="submit" className="btn-solid" disabled={status === "sending" || status === "sent"}>
          {status === "sent" ? "Thanks — we'll reply within one business day" : status === "sending" ? "Sending…" : submitLabel}
        </button>
        {status === "error" && (
          <p className="contact-form-note">
            Something went wrong — call us at (956) 221-2400 instead.
          </p>
        )}
      </form>
    </div>
  );
}
