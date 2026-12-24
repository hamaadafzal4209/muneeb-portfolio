"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { links, pages, profile } from "@/lib/content";
import { Logo } from "./header";
import { Button, Label, container } from "./ui";

const contacts = [
  ["Email", profile.email, links.email],
  ["LinkedIn", profile.linkedin, links.linkedin],
  ["Behance", profile.behance, links.behance],
];

const footerLink = "inline-flex min-h-11 items-center text-sm hover:text-[#a7c7ff]";

export function Footer({ year }: { year: number }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const contact = pathname === "/contact";

  return (
    <footer className="bg-night text-white">
      <div className={`${container} pt-20 sm:pt-28 xl:pt-32`}>
        <Label>
          <span className="text-[#7eafff]">▪ Have a project in mind?</span>
        </Label>
        <h2 className={`reveal font-extra text-[clamp(2.6rem,9.4vw,8.5rem)] leading-[.91] tracking-[-.045em] ${home || contact ? "uppercase" : ""}`}>
          Let&apos;s make
          <br />
          <span className="text-[#3474df]">something</span>
          <br />
          meaningful.
        </h2>
        <div className={`mt-10 grid gap-8 pb-16 sm:pb-24 ${contact ? "sm:flex sm:items-center" : "md:grid-cols-2"}`}>
          <div className={`flex max-w-lg items-start gap-5 ${contact ? "flex-wrap sm:max-w-none sm:flex-nowrap sm:items-center" : "flex-col"}`}>
            <p className={`max-w-md text-base leading-relaxed text-[#c4c5c8] ${contact ? "sm:order-2" : ""}`}>
              Have a product idea, a complex workflow, or a digital experience that needs thoughtful design? Let&apos;s talk.
            </p>
            <Button
              href={contact ? "#project-brief" : "/contact"}
              kind="blue"
              arrow={home ? "b43ce67ac17c2849" : contact ? "ce68e3847a92a89d" : "6362ea6a19cabea1"}
            >
              Start a Conversation
            </Button>
          </div>
          {!contact && (
            <div>
              {contacts.map(([label, value, href]) => (
                <a key={label} href={href} className="group flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-white/15 py-3 text-sm hover:text-[#a7c7ff]">
                  <span className="text-xs font-semibold tracking-widest text-[#7eafff] uppercase">{label}</span>
                  <span className="break-all">{value}</span>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-6 border-t border-white/15 pt-8 sm:pt-12">
          <div>
            <Logo />
            <p className="max-w-64 text-sm leading-relaxed text-[#c4c5c8]">Designing digital products that make complex things feel simple.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">
            {pages
              .filter(({ label }) => ["Home", "Work", "About", "Contact"].includes(label))
              .map(({ label, href }) => (
                <Link key={label} href={href} className={footerLink}>{label}</Link>
              ))}
            {[contacts[1], contacts[2], contacts[0]].map(([label, , href]) => (
              <a key={label} href={href} className={footerLink}>{label}</a>
            ))}
          </nav>
        </div>
        <p className="py-10 text-sm text-[#c4c5c8]">© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
