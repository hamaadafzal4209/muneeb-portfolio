"use client";

import { useState } from "react";
import { Accent, SectionHeader, container, num, section } from "./ui";

const steps = [
  ["Discover", "Understand users, business goals, and the problem."],
  ["Define", "Organize insights, structure information, and establish direction."],
  ["Design", "Create user flows, wireframes, and refined interfaces."],
  ["Validate", "Review usability, test interactions, and improve the experience."],
  ["Deliver", "Prepare prototypes, design systems, and developer handoff."],
];

export function Process() {
  const [active, setActive] = useState(2);

  return (
    <section className={`${section} bg-canvas`}>
      <div className={container}>
        <SectionHeader label="Design Process">
          From Problem to <Accent>Product.</Accent>
        </SectionHeader>
        <div aria-label="Design process steps" className="reveal-stagger grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-5 md:gap-x-0">
          {steps.map(([name, description], i) => (
            <button key={name} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className="reveal group/step relative flex min-h-11 cursor-pointer flex-col items-start border-t border-line pt-5 pr-4 text-left">
              <span className={`absolute -top-1.5 left-0 size-3 rounded-full bg-brand transition-transform group-hover/step:scale-125 ${active === i ? "scale-125 ring-4 ring-blue/20" : ""}`} />
              <span className={`font-extra text-4xl transition-colors sm:text-6xl ${active === i ? "text-blue" : ""}`}>{num(i)}</span>
              <b className="mt-1 font-jakarta-bold text-lg">{name}</b>
              <span className="mt-2 max-w-48 text-sm leading-relaxed text-muted">{description}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
