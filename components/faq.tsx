"use client";

import { useState } from "react";
import { Accent, Label, body, container, heading, section, split } from "./ui";

const questions = [
  ["How do we get started?", "We begin with a short intro call to understand your goals, users, and constraints. From there, I share a clear scope, timeline, and set of deliverables."],
  ["Do you work with developers?", "Yes. I work alongside developers during design and provide clear specs, reusable components, and a structured handoff."],
  ["Can you join an existing product?", "Yes. I can start with your current flows and design system, then help improve the areas that matter most to your users."],
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={`${section} bg-paper`}>
      <div className={`${container} ${split} !items-start`}>
        <div>
          <Label>FAQ</Label>
          <h2 className={heading}>
            Good
            <br />
            <Accent>questions.</Accent>
          </h2>
          <p className={`${body} mt-4`}>A few things clients usually ask before we start working together.</p>
        </div>
        <div>
          {questions.map(([question, answer], i) => (
            <div key={question} className="border-b border-line">
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-3 py-2 text-left font-jakarta-bold text-lg transition-colors hover:text-blue">
                  {question}
                  <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors ${open === i ? "bg-brand text-white" : ""}`}>
                    {open === i ? "−" : "+"}
                  </span>
                </button>
              </h3>
              <div id={`faq-${i}`} inert={open !== i} className={`grid transition-[grid-template-rows] duration-300 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="min-h-0 overflow-hidden">
                  <p className={`${body} pr-8 pb-5`}>{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
