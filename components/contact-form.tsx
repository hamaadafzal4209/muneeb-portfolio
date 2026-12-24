"use client";

import { useRef, useState, type FormEvent } from "react";
import { budgets, profile, projectTypes } from "@/lib/content";
import { Accent, Icon, Label, buttonBase, card } from "./ui";

const field = "block min-h-12 w-full rounded-2xl border border-line bg-canvas px-4 py-3 text-base text-ink placeholder:text-muted";
const fieldLabel = "mb-2 block font-jakarta-semibold text-xs font-semibold tracking-widest text-muted uppercase";

function Choices({ label, name, options, value, onChange, tone }: {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  tone: "blue" | "black";
}) {
  return (
    <fieldset>
      <legend className="mb-2 font-jakarta-semibold text-xs font-semibold tracking-widest text-muted uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} className="peer sr-only" />
            <span className={`inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue active:scale-95 ${value === option ? `${tone === "blue" ? "bg-brand" : "bg-night"} text-white` : "bg-paper hover:bg-soft"}`}>
              {option}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ContactForm() {
  const [type, setType] = useState(projectTypes[0]);
  const [budget, setBudget] = useState(budgets[1]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    sending.current = true;
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        setError(result.error || `Please try again or email ${profile.name} directly.`);
        setStatus("error");
        return;
      }
      form.reset();
      setType(projectTypes[0]);
      setBudget(budgets[1]);
      setStatus("sent");
    } catch {
      setError(`Could not confirm that your message was sent. Please try again or email ${profile.name} directly.`);
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={submit} aria-busy={status === "sending"} className={`${card} grid gap-6 p-5 sm:p-9 xl:p-12`}>
      <div className="reveal">
        <Label>Project Brief</Label>
        <h2 className="font-extra text-[clamp(1.85rem,4vw,2.6rem)] leading-tight tracking-tight">
          Tell me about your <Accent>project.</Accent>
        </h2>
      </div>
      <fieldset disabled={status === "sending"} className="grid min-w-0 gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className={fieldLabel}>Full Name</span>
            <input className={field} name="name" autoComplete="name" placeholder="John Carter" maxLength={100} required />
          </label>
          <label>
            <span className={fieldLabel}>Email</span>
            <input className={field} name="email" type="email" autoComplete="email" placeholder="john@company.com" maxLength={254} required />
          </label>
        </div>
        <Choices label="Project Type" name="project-type" options={projectTypes} value={type} onChange={setType} tone="blue" />
        <Choices label="Budget Range" name="budget" options={budgets} value={budget} onChange={setBudget} tone="black" />
        <label>
          <span className={fieldLabel}>Message</span>
          <textarea className={`${field} min-h-36 resize-y`} name="message" placeholder="Tell me a bit about your product, goals, timeline and anything else that would help me understand the project…" maxLength={5000} required />
        </label>
        <div hidden aria-hidden="true">
          <label>
            Leave this field empty
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xs text-sm text-muted">Your project brief goes directly to my inbox.</p>
        <button type="submit" disabled={status === "sending"} className={`${buttonBase} cursor-pointer bg-brand text-white hover:bg-[#003ba0] disabled:cursor-wait`}>
          {status === "sending" ? "Sending…" : "Send Message"}{" "}
          <Icon file="6362ea6a19cabea1" className="transition-transform group-hover/cta:translate-x-1" />
        </button>
      </div>
      {status === "sent" && (
        <p role="status" className="rounded-xl bg-soft p-3 text-sm">Thanks! Your message was sent. I’ll reply to the email address you provided.</p>
      )}
      {status === "error" && (
        <p role="alert" className="rounded-xl bg-soft p-3 text-sm">
          {error}{" "}
          <a href={`mailto:${profile.email}`} className="font-semibold text-blue underline">Email {profile.name}</a>
        </p>
      )}
    </form>
  );
}
