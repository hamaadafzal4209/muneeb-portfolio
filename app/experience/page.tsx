import type { Metadata } from "next";
import { Marquee } from "@/components/marquee";
import { PageHero } from "@/components/page-hero";
import { Stats } from "@/components/stats";
import { Accent, Icon, Label, SectionHeader, body, container, heading, section } from "@/components/ui";

export const metadata: Metadata = { title: "Experience" };

const roles = [
  ["2024 – 2025", "Creation Next Inc.", "Product Designer", "Leading end-to-end product design for SaaS and CRM platforms, from discovery and information architecture to polished, developer-ready interfaces.", "Built a scalable design system across products", "Reduced design-to-dev handoff time significantly"],
  ["2023 – 2024", "Netsol Technologies", "UI/UX Designer", "Designed enterprise dashboards and workflow tools, translating dense business requirements into clear, usable interfaces for large teams.", "Redesigned core dashboards with improved data hierarchy", "Ran usability reviews with internal stakeholders"],
  ["2022 – 2023", "Wix Patriots", "UI Designer", "Created responsive websites and landing pages with a strong visual identity, focused on clarity, storytelling, and conversion.", "Delivered 10+ client websites on tight timelines", "Established reusable layout patterns for faster delivery"],
  ["2021 – 2022", "Peak Solution Colleges", "Designer", "Designed learning materials and digital assets while mentoring students in UX/UI fundamentals, tools, and portfolio building.", "Mentored 50+ students in design fundamentals", "Developed a structured UX curriculum"],
  ["2021", "AppsGenii Technologies", "UI/UX Designer", "Where it started — designing mobile app interfaces and early product concepts while learning the craft of user research and prototyping.", "Shipped first mobile app designs to production", "Built foundations in prototyping and user flows"],
];

const education = [
  ["Education", "B.S. in Computer Science", "University program focused on human-computer interaction and software foundations.", "2017 – 2021"],
  ["Certification", "Google UX Design Certificate", "Professional program covering research, wireframing, prototyping, and testing.", "2022"],
  ["Certification", "Interaction Design Foundation", "Advanced coursework in usability, accessibility, and design systems thinking.", "2023"],
];

function Skill({ name, score, dark = false }: { name: string; score: number; dark?: boolean }) {
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-2">
        <span className="font-jakarta-bold text-sm sm:text-lg">{name}</span>
        <span className={`font-extra text-2xl sm:text-3xl ${dark ? "text-[#7eafff]" : "text-blue"}`}>{score}%</span>
      </div>
      <div role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} className={`h-2.5 overflow-hidden rounded-full ${dark ? "bg-white/20" : "bg-line"}`}>
        <div className="skill-grow h-full origin-left rounded-full bg-brand" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHero label="Experience" contactLabel="Explore My Journey" primaryHref="#journey" description="A journey of designing across startups, product teams, and educational institutions — learning something new at every step and turning it into clearer, more thoughtful digital experiences.">
        Experience <Accent>&amp;<br />Growth.</Accent>
      </PageHero>
      <Marquee />

      <section id="journey" className={`${section} scroll-mt-24 bg-paper`}>
        <div className={`${container} grid gap-10 lg:grid-cols-[.5fr_1fr] lg:gap-14`}>
          <div className="self-start lg:sticky lg:top-28">
            <Label>My Journey</Label>
            <h2 className={heading}>
              Where
              <br />
              I&apos;ve
              <br />
              <Accent>worked.</Accent>
            </h2>
            <p className={`${body} mt-4 max-w-xs`}>Five roles. Five chapters. Each one shaped how I research, design, and ship.</p>
          </div>
          <ol>
            {roles.map(([dates, company, title, text, first, second], i) => (
              <li key={company} className="reveal grid gap-3 sm:grid-cols-[.32fr_1fr] sm:gap-5">
                <div className={`flex gap-2 border-t border-line pt-4 text-sm sm:block ${i === 0 ? "text-blue" : "text-muted"}`}>
                  {dates}
                  {i === 0 && <p className="text-xs uppercase">Current</p>}
                </div>
                <div className="relative border-l border-line pt-2 pb-10 pl-7 sm:pl-14">
                  <span className={`absolute top-3 -left-1.5 size-3 rounded-full border-2 border-brand ${i === 0 ? "bg-brand" : "bg-paper"}`} />
                  <h3 className="font-extra text-[clamp(1.5rem,3vw,2rem)] leading-tight">{company}</h3>
                  <p className="mt-1 text-sm text-muted">{title}</p>
                  <p className={`${body} mt-4`}>{text}</p>
                  <ul className="mt-4 grid gap-2 text-sm">
                    {[first, second].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Icon file="ff37662b9c0a3b96" className="mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHeader label="Skills Growth" aside="Skills sharpened through real products, real users, and real constraints — and still growing every project.">
            Always
            <br />
            <Accent>learning.</Accent>
          </SectionHeader>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-5 rounded-3xl bg-soft p-6 sm:p-9">
              <Skill name="UI Design" score={95} />
              <Skill name="UX Research" score={85} />
              <Skill name="Prototyping" score={90} />
            </div>
            <div className="grid gap-5 rounded-3xl bg-night p-6 text-white sm:p-9">
              <Skill name="Design Systems" score={88} dark />
              <Skill name="Visual Design" score={92} dark />
              <p className="border-t border-white/20 pt-3 text-sm text-[#c4c5c8]">
                <span className="text-xs tracking-widest text-[#7eafff] uppercase">Currently exploring</span>
                <br />
                Advanced data visualization, AI-assisted workflows, and accessibility-first design practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper`}>
        <div className={container}>
          <SectionHeader label="Education & Certifications" aside="Formal training and certifications that back up the hands-on experience.">
            Built on
            <br />
            <Accent>learning.</Accent>
          </SectionHeader>
          <div className="grid gap-5 md:grid-cols-3">
            {education.map(([kind, title, text, years]) => (
              <article key={title} className="reveal rounded-3xl border border-line bg-canvas p-6 transition-transform hover:-translate-y-1 sm:p-8">
                <span className="mb-4 grid size-12 place-items-center rounded-full border border-line bg-paper">
                  <Icon file="056713b6c9826c2b" />
                </span>
                <Label>{kind}</Label>
                <h3 className="font-extra text-2xl leading-tight">{title}</h3>
                <p className={`${body} mt-3`}>{text}</p>
                <p className="mt-4 text-sm font-semibold text-blue">{years}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHeader label="Highlights">
            The journey in <Accent>numbers.</Accent>
          </SectionHeader>
          <Stats experience />
        </div>
      </section>
    </>
  );
}
