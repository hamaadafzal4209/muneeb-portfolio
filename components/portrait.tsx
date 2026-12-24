import { profile } from "@/lib/content";
import { Photo } from "./photo";
import { Icon } from "./ui";

export function Portrait({ type }: { type: "home" | "summary" | "about" }) {
  const home = type === "home";
  return (
    <div className={`relative isolate mx-auto aspect-[.96] w-full ${home ? "max-w-[480px]" : "max-w-[530px]"}`}>
      <div className="absolute inset-x-[1%] top-[11%] bottom-[1%] overflow-hidden">
        <div className="aspect-square w-full rounded-full bg-brand" />
      </div>
      <Photo
        file={profile.portrait}
        alt={`${profile.name} wearing an orange jacket`}
        priority={type !== "summary"}
        className={`absolute top-0 left-[3%] h-full max-w-none object-contain ${type === "summary" ? "w-[90%]" : "w-[94%]"}`}
      />
      {type !== "summary" && (
        <div className={`absolute right-0 z-10 grid size-[clamp(4.5rem,8.5vw,7.5rem)] place-content-center justify-items-center gap-1.5 rounded-full border border-line bg-paper text-center font-inter-medium text-[12px] leading-tight tracking-wide uppercase shadow-[0_8px_18px_#17191d14] ${home ? "top-0" : "right-[-2%] bottom-[18%]"}`}>
          <span className="size-2.5 rounded-full bg-brand motion-safe:animate-beacon" />
          Available
          <br />
          for work
        </div>
      )}
      {type === "about" && <Icon file="a194266f09f41184" className="absolute top-0 right-0 dark:invert" />}
    </div>
  );
}
