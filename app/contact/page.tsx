import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Photo } from "@/components/photo";
import { Accent, Icon, Label, SectionHeader, body, card, container, num, section } from "@/components/ui";
import { links, profile } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

const details = [
  { label: "Email", value: profile.email, href: links.email, icon: "23f322eeb4b9dc8c" },
  { label: "LinkedIn", value: profile.linkedin.replace("linkedin.com", ""), href: links.linkedin, icon: "adc715d2a6430591" },
  { label: "Behance / Dribbble", value: profile.behance, href: `https://${profile.behance}`, icon: "e01bdbeb55466c38" },
  { label: "Location", value: profile.location, href: "", icon: "056713b6c9826c2b" },
];

const answers = [
  ["What's your design process?", "I move through discover, define, design, validate and deliver — with clear checkpoints and feedback at every stage."],
  ["How long does a project take?", "Landing pages take 1–2 weeks, while SaaS and CRM products typically run 4–8 weeks depending on scope."],
  ["Are you available right now?", "Yes — I'm currently open to new freelance and full-time opportunities. Send a message to lock in a start date."],
];

export default function ContactPage() {
  return (
    <>
      <section className="relative border-b-8 border-line/55 px-4 pt-32 pb-14 text-center sm:pt-[150px] sm:pb-20">
        <Icon file="80232950a5318c87" className="absolute top-[26%] left-[9.7%] hidden motion-safe:animate-float sm:block" />
        <Icon file="27fce1a6d6994508" className="absolute top-[43%] right-[11%] hidden motion-safe:animate-float [animation-delay:-2s] sm:block" />
        <div className="motion-safe:animate-enter">
          <Label>Get in touch</Label>
          <h1 className="font-extra text-[clamp(2.7rem,10vw,9rem)] leading-[.97] tracking-[-.035em]">
            LET&apos;S WORK
            <br />
            <Accent>TOGETHER.</Accent>
          </h1>
          <p className={`${body} mx-auto mt-6 max-w-[640px] sm:text-lg`}>Have a SaaS platform, CRM, website or mobile app that needs thoughtful design? Tell me about your project and let&apos;s shape something clear, useful and beautiful.</p>
          <a href="#project-brief" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full border border-line bg-paper px-5 text-sm font-semibold shadow-sm transition hover:-translate-y-1">
            <span className="size-2.5 rounded-full bg-green-500 motion-safe:animate-beacon" />
            Available for new projects
          </a>
        </div>
      </section>

      <section id="project-brief" className={`${container} grid scroll-mt-24 gap-6 pt-2 lg:grid-cols-[1.67fr_1fr] lg:gap-8`}>
        <ContactForm />
        <aside className="grid content-start gap-4" aria-label="Contact details">
          {details.map(({ label, value, href, icon }) => {
            const content = (
              <>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-soft dark:[&_img]:brightness-150">
                  <Icon file={icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold tracking-widest text-blue uppercase">{label}</span>
                  <span className="block font-jakarta-bold text-sm break-words sm:text-base">{value}</span>
                  {!href && <span className="block text-sm text-muted">PKT · UTC +5 · Mon – Fri</span>}
                </span>
                {href && <Icon file="7f39f5712663c019" className="transition-transform group-hover:translate-x-1" />}
              </>
            );
            const className = `${card} reveal group flex min-h-20 items-center gap-4 px-5 py-4 sm:px-6`;
            return href ? (
              <a key={label} href={href} className={`${className} transition-transform hover:-translate-y-0.5`}>{content}</a>
            ) : (
              <div key={label} className={className}>{content}</div>
            );
          })}
          <div className="relative isolate grid min-h-[240px] grid-cols-2 items-center overflow-hidden rounded-3xl bg-brand p-4 text-white sm:min-h-[310px]">
            <div className="absolute -bottom-[20%] -left-[8%] aspect-square w-[74%] rounded-full bg-[#10377e]" />
            <Photo file={profile.portrait} alt={profile.name} className="absolute bottom-[-10%] left-[-7%] h-[112%] max-w-none object-contain" />
            <div className="relative col-start-2 py-4">
              <Icon file="f5e39b7e606d638b" />
              <p className="my-3 font-extra text-[clamp(1.35rem,2.35vw,2rem)] leading-tight">
                Typical reply
                <br />
                within 24
                <br />
                hours.
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#17191d]">
                <span className="size-2 rounded-full bg-green-500" />
                Online now
              </span>
            </div>
          </div>
        </aside>
      </section>

      <section className={section}>
        <div className={container}>
          <SectionHeader label="Quick answers">
            Before you <Accent>ask.</Accent>
          </SectionHeader>
          <div className="grid gap-5 md:grid-cols-3">
            {answers.map(([question, answer], i) => (
              <article key={question} className={`${card} reveal p-6 transition-transform hover:-translate-y-1 sm:p-8`}>
                <p className="font-extra text-5xl text-blue">{num(i)}</p>
                <h3 className="mt-2 font-jakarta-bold text-xl">{question}</h3>
                <p className={`${body} mt-3`}>{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
