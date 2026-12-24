import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { profile } from "@/lib/content";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: `${profile.name} — ${profile.role}`, template: `%s — ${profile.name}` },
  description: "UX/UI Designer crafting digital experiences that make complex things feel simple.",
};

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen bg-white text-zinc-950 antialiased">
        <SiteShell year={await currentYear()}>{children}</SiteShell>
      </body>
    </html>
  );
}
