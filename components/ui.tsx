import Link from "next/link";
import type { ReactNode } from "react";

export const container = "mx-auto w-[min(89%,1280px)]";
export const section = "py-16 sm:py-24 xl:py-32";
export const split = "grid items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20";
export const body = "text-base leading-relaxed text-muted";
export const heading = "font-extra text-[clamp(2.5rem,6vw,5rem)] leading-[.98] tracking-[-.035em]";
export const display = "font-extra text-[clamp(3rem,7.5vw,6rem)] leading-[.93] tracking-[-.04em]";
export const card = "rounded-3xl border border-line bg-paper";
export const buttonBase =
  "group/cta inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-inter-medium text-sm font-medium transition-[background-color,color,translate,scale] duration-300 hover:-translate-y-0.5 active:scale-[.96]";

export const num = (index: number) => `0${index + 1}`;

export function Icon({ file, className = "" }: { file: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- small decorative SVGs
  return <img src={`/assets/${file}.svg`} alt="" className={`inline-block shrink-0 ${className}`} />;
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 font-jakarta-semibold text-xs font-semibold tracking-[.2em] text-blue uppercase">
      {children}
    </p>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-blue">{children}</span>;
}

export function SectionHeader({ label, children, aside, wide = false }: {
  label: string;
  children: ReactNode;
  aside?: string;
  wide?: boolean;
}) {
  return (
    <header className={`reveal mb-8 items-end lg:mb-12 ${aside ? "grid gap-5 md:grid-cols-2 md:gap-8" : ""} ${wide ? "lg:grid-cols-[1.65fr_1fr]" : ""}`}>
      <div>
        <Label>{label}</Label>
        <h2 className={heading}>{children}</h2>
      </div>
      {aside && <p className={`${body} max-w-xl`}>{aside}</p>}
    </header>
  );
}

const kinds = {
  black: "bg-night text-white hover:bg-brand",
  white: "border border-line bg-paper text-ink hover:bg-soft",
  blue: "bg-brand text-white hover:bg-[#003ba0]",
};

export function Button({ href, children, kind = "black", arrow, compact = false }: {
  href: string;
  children: ReactNode;
  kind?: keyof typeof kinds;
  arrow?: boolean | string;
  compact?: boolean;
}) {
  return (
    <Link href={href} className={`${buttonBase} whitespace-nowrap ${compact ? "max-sm:px-3" : ""} ${kinds[kind]}`}>
      {children}
      {arrow && (
        <Icon
          file={typeof arrow === "string" ? arrow : "0d462581cabe456a"}
          className="transition-transform group-hover/cta:translate-x-1"
        />
      )}
    </Link>
  );
}

export function TextLink({ href, children, icon = "7f39f5712663c019", newTab = false }: {
  href: string;
  children: ReactNode;
  icon?: string;
  newTab?: boolean;
}) {
  return (
    <Link
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className={`group/link inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-current/25 underline-offset-4 transition-colors ${newTab ? "hover:decoration-current" : "hover:text-blue"}`}
    >
      {children}
      {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      <Icon file={icon} className="transition-transform group-hover/link:translate-x-1" />
    </Link>
  );
}
