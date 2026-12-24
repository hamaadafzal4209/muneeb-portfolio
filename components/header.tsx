"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { pages, profile } from "@/lib/content";
import { Button, Icon } from "./ui";

export function Logo() {
  return (
    <Link href="/" className="inline-flex min-h-11 shrink-0 items-center font-extra text-xl font-extrabold">
      {profile.name}
      <span className="mt-2 ml-0.5 size-2 rounded-full bg-brand" />
    </Link>
  );
}

export function Header({ dark, onTheme }: { dark: boolean; onTheme: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  const navLinks = (mobile = false) =>
    pages.map(({ label, href }) => (
      <Link
        key={href}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        onClick={() => setOpen(false)}
        className={`relative inline-flex min-h-11 items-center text-sm transition-colors hover:text-blue ${pathname === href ? "text-blue" : "text-ink"} ${mobile ? "rounded-xl px-4 hover:bg-soft" : "after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-blue after:transition-transform hover:after:scale-x-100"}`}
      >
        {label}
      </Link>
    ));

  return (
    <header className="sticky top-3 z-30 mx-auto -mb-[70px] flex w-fit max-w-[94%] justify-center pt-3 sm:top-4 sm:pt-2">
      <nav
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        className="relative flex items-center gap-2 rounded-full border border-line bg-paper px-2 py-2 pl-3 font-inter-medium shadow-[0_8px_18px_#17191d14] sm:gap-3 sm:pl-7 lg:gap-9 xl:gap-12"
      >
        <Logo />
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">{navLinks()}</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={dark}
            onClick={onTheme}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line transition hover:bg-soft active:scale-90"
          >
            {dark ? <span aria-hidden="true">☀</span> : <Icon file="f72c0441371c9ba5" />}
          </button>
          <Button href="/contact" compact>Let&apos;s Talk</Button>
          <button
            ref={toggle}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-line text-xl transition hover:bg-soft lg:hidden"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
        <div id="mobile-menu" hidden={!open} className="absolute inset-x-0 top-[calc(100%+8px)] rounded-3xl border border-line bg-paper p-2 shadow-xl lg:hidden">
          {open && <div className="grid motion-safe:animate-enter">{navLinks(true)}</div>}
        </div>
      </nav>
    </header>
  );
}
