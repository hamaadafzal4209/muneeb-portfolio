import type { ReactNode } from "react";
import { Button, Icon, Label, body, container, display, split } from "./ui";

export function PageHero({ label, children, description, contactLabel, primaryHref = "/contact" }: {
  label: string;
  children: ReactNode;
  description: string;
  contactLabel: string;
  primaryHref?: string;
}) {
  return (
    <section className={`${container} ${split} !items-end pt-36 pb-16 sm:pt-48 sm:pb-28`}>
      <div className="relative motion-safe:animate-enter">
        <div className="flex items-start gap-2">
          <Label>{label}</Label>
          <Icon file="80232950a5318c87" className="motion-safe:animate-float" />
        </div>
        <h1 className={display}>{children}</h1>
      </div>
      <div className="relative motion-safe:animate-enter [animation-delay:90ms]">
        <p className={`${body} max-w-lg`}>{description}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={primaryHref} arrow>{contactLabel}</Button>
          <Button href="/work" kind="white">View My Work</Button>
        </div>
        <Icon file="508fc98f75161610" className="absolute right-0 bottom-3 hidden motion-safe:animate-float [animation-delay:-2s] xl:block" />
      </div>
    </section>
  );
}
