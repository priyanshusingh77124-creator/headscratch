import Image from "next/image";
import type { Project } from "@/data/site";

/** Laptop screenshot with the phone version overlapping its corner. */
export function ProjectShots({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <div className="relative pb-10 sm:pb-14">
      <Image
        src={project.desktop.src}
        alt={project.desktop.alt}
        sizes="(min-width: 1152px) 960px, 88vw"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        className="w-[88%] rounded-md"
      />
      <Image
        src={project.phone.src}
        alt={project.phone.alt}
        sizes="(min-width: 1152px) 250px, 26vw"
        className="absolute right-0 bottom-0 w-[26%] max-w-64 rounded-xl border-4 border-night sm:rounded-3xl sm:border-8"
      />
    </div>
  );
}
