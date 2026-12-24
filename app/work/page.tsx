import type { Metadata } from "next";
import { Stats } from "@/components/stats";
import { container } from "@/components/ui";
import { WorkGallery } from "@/components/work-gallery";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <WorkGallery />
      <section aria-label="Career highlights" className="bg-paper py-16 sm:py-24">
        <div className={container}>
          <Stats />
        </div>
      </section>
    </>
  );
}
