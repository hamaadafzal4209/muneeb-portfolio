"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { links, projects } from "@/lib/content";
import { Photo } from "./photo";
import { Accent, Icon, Label, TextLink, body, container, display, num, split } from "./ui";

const filters = ["All", "SaaS", "E-commerce", "Mobile", "Dashboards"];

function CaseButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="group/case inline-flex min-h-11 cursor-pointer items-center gap-2 text-left text-sm font-semibold transition-colors hover:text-blue">
      {children}
      <Icon file="7f39f5712663c019" className="transition-transform group-hover/case:translate-x-1" />
    </button>
  );
}

function CaseDialog({ index, setIndex }: { index: number | null; setIndex: (index: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  const project = index === null ? null : projects[index];

  return (
    <dialog
      ref={ref}
      onClose={() => setIndex(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) setIndex(null);
      }}
      aria-labelledby="case-title"
      className="m-auto max-h-[90dvh] w-[min(92vw,850px)] overflow-auto rounded-3xl border border-line bg-paper text-ink shadow-2xl backdrop:bg-black/65 motion-safe:open:animate-enter"
    >
      {project && index !== null && (
        <div className="p-5 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Label>{num(index)} / {project.tag}</Label>
              <h2 id="case-title" className="font-extra text-3xl leading-tight sm:text-5xl">{project.title}</h2>
            </div>
            <button autoFocus type="button" onClick={() => setIndex(null)} aria-label="Close case study" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-2xl transition hover:bg-soft">×</button>
          </div>
          <Photo key={project.file} file={project.file} alt={project.title} className="mt-5 max-h-[45dvh] w-full rounded-2xl object-cover" />
          <p className={`${body} mt-5`}>{project.description}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <TextLink href={links.behance} newTab>View Behance Profile</TextLink>
            <CaseButton onClick={() => setIndex((index + 1) % projects.length)}>Next project</CaseButton>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function WorkGallery() {
  const [filter, setFilter] = useState("All");
  const [openCase, setOpenCase] = useState<number | null>(null);
  const visible = projects
    .map((project, index) => ({ ...project, index }))
    .filter((project) => filter === "All" || filter === project.filter);

  return (
    <>
      <section className={`${container} pt-36 pb-12 sm:pt-44 sm:pb-16`}>
        <div className={`${split} !items-end`}>
          <div className="relative motion-safe:animate-enter">
            <div className="flex items-start gap-2">
              <Label>Selected Work</Label>
              <Icon file="80232950a5318c87" className="motion-safe:animate-float" />
            </div>
            <h1 className={display}>
              Work That
              <br />
              Makes a
              <br />
              <Accent>Difference.</Accent>
            </h1>
          </div>
          <div className="pb-1">
            <p className={`${body} mb-4 max-w-lg`}>A curated collection of digital products I&apos;ve designed across SaaS, CRM, e-commerce, mobile applications, and data-rich dashboards — each shaped by research, structure, and purposeful visual design.</p>
            <div aria-label="Filter projects" className="flex flex-wrap gap-2">
              {filters.map((name) => (
                <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold transition active:scale-95 ${filter === name ? "bg-night text-white" : "bg-paper hover:bg-soft"}`}>
                  {name}
                </button>
              ))}
            </div>
            <p className="sr-only" role="status">{visible.length} projects</p>
          </div>
        </div>
      </section>

      <section aria-label="Projects" className={`${container} reveal-stagger grid gap-6 pb-20 sm:grid-cols-2 sm:gap-8 sm:pb-28`}>
        {visible.map((project) => {
          const { index } = project;
          const wide = filter === "All" && (index === 0 || index === 3);
          const dark = index === 0 && wide;
          return (
            <article
              key={`${filter}-${index}`}
              className={`reveal group overflow-hidden rounded-3xl p-5 transition-shadow hover:shadow-lg sm:p-8 ${wide ? `grid items-center gap-6 sm:col-span-2 md:gap-10 ${index === 0 ? "md:grid-cols-[1.45fr_1fr]" : "md:grid-cols-[1fr_1.45fr]"}` : "flex flex-col gap-4"} ${dark ? "bg-night text-white" : wide ? "bg-soft" : "border border-line bg-paper"}`}
            >
              <button type="button" aria-label={`View ${project.title}`} onClick={() => setOpenCase(index)} className={`block w-full cursor-pointer overflow-hidden rounded-2xl ${index === 3 && wide ? "md:order-2" : ""}`}>
                <Photo file={project.file} alt={project.title} priority={index === 0} className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${wide ? "aspect-[1.48]" : "aspect-[1.55]"}`} />
              </button>
              <div className={wide ? "max-w-lg" : "flex flex-1 flex-col"}>
                <div className={`flex gap-2 ${wide ? "flex-col items-start" : "flex-wrap items-center justify-between"}`}>
                  <p className={`font-extra leading-none ${wide ? "text-[clamp(4.5rem,11vw,9rem)]" : "text-[clamp(3rem,6vw,4.5rem)]"} ${index % 2 === 0 ? (dark ? "text-[#3474df]" : "text-blue") : ""}`}>{num(index)}</p>
                  <span className={`font-jakarta-semibold text-xs font-semibold tracking-widest uppercase ${wide ? (dark ? "text-[#a7c7ff]" : "text-blue") : "rounded-full bg-soft px-3 py-1 text-muted"}`}>{project.tag}</span>
                </div>
                <h2 className={`mt-2 font-extra leading-tight ${wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl"}`}>{project.title}</h2>
                <p className={`mt-2 text-base leading-relaxed ${dark ? "text-[#c4c5c8]" : "text-muted"}`}>{project.description}</p>
                <div className="mt-auto flex flex-wrap items-center gap-x-5 pt-2">
                  <CaseButton onClick={() => setOpenCase(index)}>View Case Study</CaseButton>
                  <TextLink href={links.behance} icon="96dff467c0ec67f1" newTab>View Behance Profile</TextLink>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <CaseDialog index={openCase} setIndex={setOpenCase} />
    </>
  );
}
