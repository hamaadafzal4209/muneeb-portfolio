"use client";

import { useState, type ReactNode } from "react";
import { Footer } from "./footer";
import { Header } from "./header";

export function SiteShell({ children, year }: { children: ReactNode; year: number }) {
  const [dark, setDark] = useState(false);

  return (
    <div data-theme={dark ? "dark" : "light"} className="min-h-dvh bg-canvas font-jakarta-regular text-ink transition-colors duration-300">
      <a href="#main-content" className="sr-only z-50 rounded-xl bg-paper p-3 focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
        Skip to content
      </a>
      <Header dark={dark} onTheme={() => setDark(!dark)} />
      <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
      <Footer year={year} />
    </div>
  );
}
