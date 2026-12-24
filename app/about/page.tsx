import type { Metadata } from "next";
import { Portrait } from "@/components/portrait";
import { Stats } from "@/components/stats";
import { Accent, Button, Icon, Label, SectionHeader, body, card, container, display, heading, num, section, split } from "@/components/ui";
import { profile } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

const principles = [
  ["Clarity first", "If a user has to think about how it works, the design isn’t finished. I simplify structure, language, and hierarchy until the next step feels obvious.", "Simple by design", "056713b6c9826c2b"],
  ["Design with data", "Taste matters, but evidence matters more. I ground decisions in research, usability testing, and real behavior — not just opinion.", "Insight over guesswork", "ff37662b9c0a3b96"],
  ["Build with developers", "Great products are shipped, not just shared. I work alongside engineers early, so designs stay realistic, scalable, and faithful in production.", "Better together", "5452bf5b47ac1899"],
];

const tools = ["Figma", "FigJam", "Notion", "Webflow", "Framer", "Maze", "Miro", "Adobe Suite"];

const quickFacts = [
  ["Location", "Based in Pakistan", "056713b6c9826c2b"],
  ["Work Style", "Open to remote", "ff37662b9c0a3b96"],
  ["Languages", "English, Urdu", "5452bf5b47ac1899"],
  ["Availability", "Available for new projects", "6362ea6a19cabea1"],
];

export default function AboutPage() {
  return (
    <>
      <section className={`${container} ${split} pt-36 pb-16 sm:pt-48 sm:pb-28`}>
        <div className="motion-safe:animate-enter">
          <div className="flex items-start gap-2">
            <Label>About Me</Label>
            <Icon file="80232950a5318c87" />
          </div>
          <h1 className={display}>
            Designer.
            <br />
            Problem
            <br />
            Solver.
            <br />
            <Accent>{profile.name}.</Accent>
          </h1>
          <p className={`${body} mt-6 max-w-lg`}>I&apos;m a UX/UI designer with 3+ years of experience creating web applications, mobile products, and SaaS platforms. I turn complex workflows into clear, intuitive digital experiences through research, structure, and purposeful visual design.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/work" arrow>Explore My Work</Button>
            <Button href="/contact" kind="white">Let&apos;s Connect</Button>
          </div>
        </div>
        <div className="motion-safe:animate-enter [animation-delay:100ms]">
          <Portrait type="about" />
        </div>
      </section>

      <section className={`${section} bg-paper`}>
        <div className={`${container} ${split} !items-start`}>
          <div>
            <Label>My Story</Label>
            <h2 className={heading}>How I got <Accent>here.</Accent></h2>
            <p className="mt-6 flex items-center gap-2 text-sm font-semibold">
              <Icon file="056713b6c9826c2b" />
              Based in {profile.location}
            </p>
          </div>
          <div className="grid gap-4">
            <p className="font-jakarta-semibold text-lg font-semibold">I started in design a little over three years ago, drawn to one simple question: why do so many digital products feel harder than they should?</p>
            <p className={body}>That curiosity led me into UX research, information architecture, and interface design. I learned to sit with messy workflows, ask the uncomfortable questions, and organize complexity until things felt simple. Since then, I&apos;ve worked across SaaS, CRM platforms, e-commerce, and mobile apps — each project sharpening how I think about structure and clarity.</p>
            <p className={body}>Today, my work sits at the intersection of research and craft. I turn complex workflows into clean, intuitive digital experiences — and I care just as much about how a product behaves as how it looks. Good design should not only look refined; it should make products easier to understand and use.</p>
          </div>
        </div>
      </section>

      <section className={`${section} ${container}`} aria-label="Career highlights">
        <Stats />
      </section>

      <section className={`${section} ${container} pt-0!`}>
        <SectionHeader label="Principles" aside="Three ideas guide every decision I make — from the first research question to the final developer handoff.">
          What I <Accent>believe.</Accent>
        </SectionHeader>
        <div className="grid gap-5 md:grid-cols-3">
          {principles.map(([title, text, tagline, icon], i) => (
            <article key={title} className={`reveal rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8 ${i === 1 ? "bg-night text-white" : "border border-line bg-paper"}`}>
              <p className={`font-extra text-5xl sm:text-7xl ${i === 1 ? "text-[#3474df]" : "text-blue"}`}>{num(i)}</p>
              <h3 className="mt-2 font-extra text-2xl">{title}</h3>
              <p className={`mt-3 text-base leading-relaxed ${i === 1 ? "text-[#c4c5c8]" : "text-muted"}`}>{text}</p>
              <p className="mt-5 flex items-center gap-2 border-t border-current/20 pt-4 text-sm">
                <Icon file={icon} />
                {tagline}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${section} bg-paper`}>
        <div className={`${container} ${split} !items-start`}>
          <div>
            <Label>Toolbox</Label>
            <h2 className={heading}>Tools I <Accent>work<br />with.</Accent></h2>
            <p className={`${body} mt-5`}>A focused set of tools for research, design, prototyping, and handoff.</p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {tools.map((tool, i) => (
              <li key={tool} className={`rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-1 ${[0, 3, 6].includes(i) ? "bg-night text-white" : [1, 5].includes(i) ? "bg-brand text-white" : "bg-soft"}`}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={`${container} ${split} !items-start`}>
          <div>
            <Label>Quick Facts</Label>
            <h2 className={heading}>A little <Accent>more.</Accent></h2>
          </div>
          <dl className={`${card} p-5 sm:p-8`}>
            {quickFacts.map(([term, value, icon]) => (
              <div key={term} className="grid grid-cols-[.75fr_1fr] gap-2 border-b border-line py-4 last:border-0">
                <dt className="flex items-center gap-2 text-xs tracking-widest text-muted uppercase">
                  <Icon file={icon} />
                  {term}
                </dt>
                <dd className="text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
