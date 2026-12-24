"use client";

import { useState } from "react";

export function Marquee({ services = false, uppercase = false }: { services?: boolean; uppercase?: boolean }) {
  const [paused, setPaused] = useState(false);
  const items = services
    ? ["UX/UI Design", "SaaS & CRM", "Mobile Apps", "Design Systems"]
    : ["Product Design", "UX Research", "SaaS Design", "Mobile App Design", "Prototyping"];

  return (
    <div className="group relative overflow-hidden bg-night py-4 text-white sm:py-7">
      <p className="sr-only">{items.join(", ")}</p>
      <div aria-hidden="true" className={`flex w-max motion-safe:animate-marquee ${paused ? "[animation-play-state:paused]" : ""} ${uppercase ? "uppercase" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center font-extra text-[clamp(1.65rem,4.25vw,3.75rem)] leading-none whitespace-nowrap">
            {items.map((item) => (
              <span key={item} className="inline-flex items-center gap-5 pr-5 sm:gap-8 sm:pr-8">
                {item}
                <span className="text-[.72em] text-[#72a6ff]">✳︎</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play scrolling text" : "Pause scrolling text"}
        className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/40 bg-night text-sm text-white motion-reduce:hidden"
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}
