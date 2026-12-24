"use client";

import { useState } from "react";
import { Photo } from "./photo";
import { Icon, num } from "./ui";

type Service = {
  name: string;
  desc: string;
  serviceDesc?: string;
  tags: string[];
  serviceTags?: string[];
  time: string;
  file?: string;
};

const services: Service[] = [
  {
    name: "UX/UI Design",
    desc: "Crafting intuitive, user-centered interfaces grounded in research and clear visual hierarchy, from first wireframe to polished handoff.",
    serviceDesc: "End-to-end product design for web and mobile — from research and user flows to polished, high-fidelity interfaces that feel intuitive from the first click.",
    tags: ["User Research", "Wireframing", "Visual Design", "Usability Testing", "Interaction Design"],
    serviceTags: ["User Research", "User Flows", "Wireframes", "High-fidelity UI"],
    time: "4 – 8 weeks",
    file: "846f10c2f7e7dad8.png",
  },
  {
    name: "SaaS & CRM Product Design",
    desc: "Designing structured, scalable SaaS experiences that simplify complex business workflows, improve information hierarchy, and make everyday tasks easier to manage.",
    tags: ["Dashboard Design", "Workflow Design", "Data Visualization", "CRM Interfaces", "Responsive Design"],
    time: "8 – 16 weeks",
    file: "a67c46ca099e06cf.png",
  },
  {
    name: "Website & Landing Page Design",
    desc: "Designing high-converting websites and landing pages that communicate value clearly and guide visitors toward action.",
    serviceDesc: "Conversion-minded websites and landing pages with a distinctive visual identity, clear storytelling, and layouts that guide visitors toward action.",
    tags: ["Landing Pages", "Responsive Layouts", "Conversion Design", "Brand Storytelling", "Web Handoff"],
    serviceTags: ["Site Architecture", "Landing Pages", "Visual Design", "Dev Handoff"],
    time: "2 – 6 weeks",
    file: "8b6fbde65117aea8.png",
  },
  {
    name: "Mobile Application Design",
    desc: "Designing mobile apps that feel native, fast and effortless, with thoughtful flows and touch-friendly interactions.",
    serviceDesc: "Thoughtful iOS and Android experiences built around real user journeys, accessibility, and native patterns — designed to feel effortless in the hand.",
    tags: ["User Flows", "Micro-interactions", "App Prototyping", "Touch Patterns"],
    serviceTags: ["App Flows", "Native Patterns", "Prototypes", "Usability Review"],
    time: "6 – 12 weeks",
    file: "d3dd9e5c12a2d731.png",
  },
  {
    name: "Design Systems & Prototyping",
    desc: "Reusable component libraries, tokens, and interactive prototypes that keep products consistent as they scale and make developer handoff seamless.",
    tags: ["Component Library", "Design Tokens", "Interactive Prototypes", "Documentation"],
    time: "3 – 8 weeks",
  },
];

/** On the home page several panels can be open at once; on Services only one. */
export function ServiceList({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState<number[]>(home ? [0] : [1]);

  return (
    <div className="grid gap-4">
      {services.map((service, i) => {
        const active = open.includes(i);
        const id = `${home ? "home" : "services"}-panel-${i}`;
        const tags = home ? service.tags : (service.serviceTags ?? service.tags);
        const showImage = active && service.file && (home || i === 1);
        const columns = showImage ? "md:grid-cols-[.85fr_1.15fr] lg:gap-12" : home ? "" : "md:grid-cols-[1fr_auto]";

        return (
          <article key={service.name} className={`reveal rounded-3xl p-5 transition-colors duration-300 sm:p-8 lg:p-10 ${active ? "bg-night text-white" : "bg-soft"}`}>
            <button
              type="button"
              onClick={() => setOpen(home ? (active ? open.filter((x) => x !== i) : [...open, i]) : active ? [] : [i])}
              aria-expanded={active}
              aria-controls={id}
              className="grid min-h-11 w-full cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 text-left sm:gap-8"
            >
              <span className={`font-extra text-xl sm:text-3xl ${active ? "text-[#3474df]" : "text-muted"}`}>{num(i)}</span>
              <span className="font-extra text-xl leading-tight sm:text-[clamp(1.4rem,2.6vw,2.1rem)]">{service.name}</span>
              <span
                aria-hidden="true"
                className={`grid size-11 place-items-center rounded-full border text-lg transition-[rotate,background-color] duration-300 ${active ? "rotate-0 border-brand bg-brand" : `border-current/30 ${home ? "rotate-90" : ""}`}`}
              >
                {active ? (
                  <Icon file={home ? "9a6183de42d05575" : "0279b50bb508309b"} />
                ) : (
                  <Icon file={home ? "5c13f14302f3b379" : "bfd5d337da2b0c81"} className="dark:invert" />
                )}
              </span>
            </button>
            <div id={id} inert={home && !active} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${active || !home ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="min-h-0 overflow-hidden">
                <div className={`grid items-center gap-5 pt-4 sm:pl-[4.25rem] ${columns}`}>
                  <div>
                    <p className={`max-w-3xl text-base leading-relaxed ${active ? "text-[#c4c5c8]" : "text-muted"}`}>
                      {home ? service.desc : (service.serviceDesc ?? service.desc)}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li key={tag} className={`rounded-full border px-3 py-1.5 text-sm ${active ? "border-white/15 bg-white/8" : "border-line bg-paper"}`}>{tag}</li>
                      ))}
                    </ul>
                    {!home && active && i === 1 && (
                      <p className="mt-5 text-sm text-[#c4c5c8]">
                        <span className="text-[#a7c7ff]">Typical timeline</span>
                        <br />
                        {service.time}
                      </p>
                    )}
                  </div>
                  {showImage ? (
                    <div className="group overflow-hidden rounded-2xl">
                      <Photo file={service.file!} alt={`${service.name} project preview`} className="aspect-[1.8] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
                    </div>
                  ) : (
                    !home && (
                      <p className={`self-start text-sm md:min-w-36 ${active ? "text-[#c4c5c8]" : "text-muted"}`}>
                        <span className={active ? "text-[#a7c7ff]" : "text-blue"}>Typical timeline</span>
                        <br />
                        {service.time}
                      </p>
                    )
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
