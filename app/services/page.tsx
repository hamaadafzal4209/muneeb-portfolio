import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { Marquee } from "@/components/marquee";
import { PageHero } from "@/components/page-hero";
import { Process } from "@/components/process";
import { ServiceList } from "@/components/service-list";
import { Accent, Icon, SectionHeader, TextLink, container, num, section } from "@/components/ui";

export const metadata: Metadata = { title: "Services" };

const options = [
  ["Project-based", "A defined scope with clear milestones — ideal for launching a new product, feature, or website.", ["Fixed scope and timeline", "Milestone-based reviews", "Full deliverable handoff"], "ff37662b9c0a3b96"],
  ["Monthly retainer", "Ongoing design support embedded with your team — perfect for evolving products and steady releases.", ["Dedicated monthly capacity", "Priority turnaround", "Weekly syncs with your team"], "5452bf5b47ac1899"],
  ["Design sprint", "A focused, time-boxed burst to validate an idea, solve a tough problem, or get a prototype in front of users fast.", ["1 – 2 week intensive", "Clickable prototype", "Findings and next steps"], "056713b6c9826c2b"],
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero label="Services" contactLabel="Start a Project" description="From early product thinking to polished, developer-ready interfaces, I help teams turn complex ideas and workflows into clear digital experiences — across SaaS, CRM, web, and mobile.">
        Designing
        <br />
        <Accent>Experiences</Accent>
        <br />
        That Work.
      </PageHero>
      <Marquee services />

      <section className={section}>
        <div className={container}>
          <SectionHeader label="What I Offer" aside="Each service is shaped around your product, your users, and your team — with clear deliverables and honest timelines.">
            Five ways I can
            <br />
            <Accent>help.</Accent>
          </SectionHeader>
          <ServiceList />
          <div className="mt-5">
            <TextLink href="/work" icon="dc38a663db977f69">See Related Projects</TextLink>
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper`}>
        <div className={container}>
          <SectionHeader label="Engagement Options" aside="Flexible ways to collaborate, depending on your scope, speed, and team. Every engagement is shaped around your goals.">
            Work <Accent>together.</Accent>
          </SectionHeader>
          <div className="grid gap-5 md:grid-cols-3">
            {options.map(([title, text, items, icon], i) => (
              <article key={title} className={`reveal flex flex-col rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:p-8 ${i === 1 ? "bg-night text-white" : "bg-soft"}`}>
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className={`text-xs tracking-widest uppercase ${i === 1 ? "text-[#a7c7ff]" : "text-blue"}`}>Option {num(i)}</span>
                  {i === 1 && <span className="rounded-full bg-brand px-2 py-1 text-xs">Most flexible</span>}
                </div>
                <h3 className="mt-2 font-extra text-2xl sm:text-3xl">{title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 1 ? "text-[#c4c5c8]" : "text-muted"}`}>{text}</p>
                <ul className="mt-5 grid gap-3 border-t border-current/20 py-5 text-sm">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Icon file={icon} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="group/discuss mt-auto flex min-h-12 items-center justify-between gap-3 font-jakarta-bold text-lg">
                  Let&apos;s discuss
                  <span className={`grid size-12 place-items-center rounded-full border transition-transform group-hover/discuss:translate-x-1 ${i === 1 ? "border-brand bg-brand" : "border-current/35"}`}>
                    <Icon file={i === 1 ? "0279b50bb508309b" : "d1bb420931fce875"} className={i !== 1 ? "dark:invert" : ""} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <Faq />
    </>
  );
}
