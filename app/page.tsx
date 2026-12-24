import Link from "next/link";
import { Marquee } from "@/components/marquee";
import { Portrait } from "@/components/portrait";
import { Process } from "@/components/process";
import { ServiceList } from "@/components/service-list";
import { Photo } from "@/components/photo";
import { Accent, Button, Icon, Label, SectionHeader, TextLink, body, container, heading, num, section, split } from "@/components/ui";
import { links, profile, projects } from "@/lib/content";

const skills = ["Product Design", "UX Research", "SaaS & CRM", "Mobile App Design", "Design Systems", "Prototyping"];

const socials = [
  ["LinkedIn", links.linkedin, "0b44eeaadb1c055e"],
  ["Behance", links.behance, "4c524d2dc9a38018"],
  ["Email", links.email, "7097167b501af332"],
];

const facts = [
  ["b15d581419cedf9a", `Based in ${profile.location}`],
  ["d7b4e930f62459ed", "3+ Years of Experience"],
  ["e0d1186cd0fef92f", "Available for new projects"],
];

const journey = [
  ["Sep 2025 – Present", "Creation Next Inc.", "Senior UX/UI Designer"],
  ["Aug 2025 – Sep 2025", "Netsol Technologies", "UX/UI Designer Intern"],
  ["Jun 2025 – Jul 2025", "Wix Patriots", "UX/UI Designer"],
  ["Dec 2024 – Apr 2025", "Peak Solution Colleges", "Graphic Design Instructor"],
  ["Jul 2024 – Jan 2025", "AppsGenii Technologies", "UX/UI Designer Intern"],
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-10 sm:pt-[126px] sm:pb-[65px]">
        <Icon file="dd20d4c2c0e7c887" className="absolute top-[16.3%] left-[9.7%] hidden motion-safe:animate-float sm:block" />
        <Icon file="72ec047fc4fbaec3" className="absolute top-[31%] right-[11%] hidden motion-safe:animate-float [animation-delay:-2s] sm:block" />
        <Icon file="227ece98caf10e18" className="absolute top-[53%] left-[7.6%] hidden motion-safe:animate-float [animation-delay:-3s] lg:block" />
        <div className={`${container} relative text-center`}>
          <div className="motion-safe:animate-enter">
            <p className="font-inter-semibold text-xs font-semibold tracking-[.2em] uppercase">Hello there! I&apos;m</p>
            <h1 className="mt-4 font-extra text-[clamp(2.65rem,11vw,10rem)] leading-none tracking-[-.035em]">
              I&apos;M <Accent>{profile.name.toUpperCase()}</Accent>
            </h1>
            <p className="mx-auto mt-5 max-w-[640px] font-jakarta-bold text-lg leading-snug sm:text-2xl">
              UX/UI Designer crafting digital experiences that make complex things feel simple.
            </p>
            <p className="mx-auto mt-4 max-w-[552px] font-inter-regular text-base leading-relaxed text-muted">
              I design intuitive web and mobile experiences, SaaS products, and CRM platforms through thoughtful research, structured problem-solving, and purposeful visual design.
            </p>
          </div>
          <div className="mt-6 grid items-center gap-6 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)_minmax(0,1fr)] lg:gap-[clamp(1.5rem,5.3vw,5.6rem)]">
            <aside className="hidden text-left motion-safe:animate-enter [animation-delay:140ms] lg:block">
              <Icon file="de42b881e2040a7e" className="mb-4" />
              <p className="max-w-56 font-jakarta-bold text-2xl leading-[1.38]">Turning complex workflows into clear, intuitive digital experiences.</p>
              <div className="mt-10 border-t border-line pt-5">
                <p className="font-extra text-[clamp(4rem,6.7vw,6rem)] leading-none">3<Accent>+</Accent></p>
                <p className="mt-2 font-inter-semibold text-xs font-semibold tracking-[.15em] text-muted uppercase">Years of Design Experience</p>
              </div>
            </aside>
            <div className="relative mx-auto w-full max-w-[480px] motion-safe:animate-enter [animation-delay:100ms]">
              <Portrait type="home" />
              <div className="relative z-10 mx-auto -mt-4 flex w-fit max-w-full flex-wrap justify-center gap-2 rounded-[2rem] border border-line bg-paper p-2 sm:-mt-7">
                <Button href="/work" arrow="cb250605cc83788a">Explore My Work</Button>
                <Button href="/contact" kind="white">Let&apos;s Connect</Button>
              </div>
            </div>
            <aside className="hidden justify-items-end gap-8 motion-safe:animate-enter [animation-delay:180ms] lg:grid">
              <div className="flex flex-wrap justify-end gap-2">
                {skills.map((skill, i) => (
                  <span key={skill} className={`rounded-full px-3.5 py-2.5 font-inter-medium text-sm whitespace-nowrap text-white transition-transform hover:-translate-y-1 ${[1, 2, 5].includes(i) ? "bg-brand" : "bg-night"}`}>{skill}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {socials.map(([label, href, icon]) => (
                  <a key={label} href={href} aria-label={label} className="grid size-12 place-items-center rounded-full border border-current transition hover:-translate-y-1 hover:bg-soft">
                    <Icon file={icon} className="dark:invert" />
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Marquee uppercase />

      <section className={section}>
        <div className={container}>
          <SectionHeader label="What I Do" wide aside="From early product thinking to polished interfaces, I help turn complex ideas and workflows into clear digital experiences.">
            Designing
            <br />
            <Accent>Experiences</Accent> That
            <br />
            Work.
          </SectionHeader>
          <ServiceList home />
          <div className="mt-5">
            <TextLink href="/work" icon="36df61e26b9de4ab">Explore All Projects</TextLink>
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper`}>
        <div className={`${container} ${split}`}>
          <div className="reveal relative">
            <Portrait type="summary" />
            <Icon file="a170c949a210d6b1" className="absolute top-2 right-10" />
          </div>
          <div className="reveal">
            <Label>About Me</Label>
            <h2 className={heading}>
              Who Is
              <br />
              <Accent>{profile.name}?</Accent>
            </h2>
            <p className={`${body} mt-5`}>I&apos;m a UX/UI designer with 3+ years of experience designing web applications, mobile products, and SaaS platforms. I enjoy understanding complex problems, organizing information, and translating user needs into simple, meaningful digital experiences.</p>
            <p className={`${body} mt-4`}>My approach combines research, structured thinking, visual clarity, and attention to detail. I believe good design should not only look refined but also make products easier to understand and use.</p>
            <ul className="my-5 grid gap-3 border-y border-line py-4 text-sm">
              {facts.map(([icon, text]) => (
                <li key={text} className="flex items-center gap-2">
                  <Icon file={icon} />
                  {text}
                </li>
              ))}
            </ul>
            <TextLink href="/about" icon="36df61e26b9de4ab">More About Me</TextLink>
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper pt-0!`}>
        <div className={container}>
          <SectionHeader label="Selected Projects" wide aside="A selection of digital products and experiences I’ve worked on across SaaS, CRM, mobile applications, and e-commerce.">
            Work That Makes a
            <br />
            <Accent>Difference.</Accent>
          </SectionHeader>
          <div className="grid gap-10 sm:gap-16">
            {projects.slice(0, 4).map((project, i) => (
              <article key={project.title} className={`${split} group reveal`}>
                <Link href={links.behance} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} — View Behance profile (opens in a new tab)`} className={`overflow-hidden rounded-2xl ${i % 2 ? "md:order-2" : ""}`}>
                  <Photo file={project.file} alt={project.title} className="aspect-[1.45] w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
                </Link>
                <div>
                  <p className={`font-extra text-[clamp(4.5rem,10vw,9.5rem)] leading-none ${i % 2 === 0 ? "text-blue" : ""}`}>{num(i)}</p>
                  <p className="mt-3 font-jakarta-semibold text-xs font-semibold tracking-widest text-blue uppercase">{project.tag}</p>
                  <h3 className="mt-2 font-extra text-2xl leading-tight sm:text-4xl">{project.title}</h3>
                  <p className={`${body} mt-3`}>{project.description}</p>
                  <TextLink href={links.behance} icon="96dff467c0ec67f1" newTab>View Behance Profile</TextLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${section} bg-paper pt-0!`}>
        <div className={`${container} ${split} !items-start`}>
          <div className="reveal">
            <Label>My Journey</Label>
            <h2 className={heading}>
              Experience
              <br />
              <Accent>&amp; Growth.</Accent>
            </h2>
          </div>
          <div>
            {journey.map(([dates, company, role], i) => (
              <div key={company} className="reveal grid gap-2 border-b border-line py-4 sm:grid-cols-[.85fr_1fr]">
                <p className={`text-sm ${i === 0 ? "text-blue" : "text-muted"}`}>{dates}</p>
                <div>
                  <p className="font-jakarta-bold">{company}</p>
                  <p className="text-sm text-muted">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />
    </>
  );
}
