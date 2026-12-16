import Image from "next/image";
import type { Project } from "@/data/site";

/** Laptop screenshot with the phone version overlapping its corner. Large is for the top of a case study. */
export function ProjectShots({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <div className="relative pb-10 sm:pb-14">
      <Image
        src={project.desktop.src}
        alt={project.desktop.alt}
        sizes={large ? "(min-width: 1152px) 960px, 88vw" : "(min-width: 1152px) 560px, (min-width: 1024px) 50vw, 88vw"}
        loading={large ? "eager" : "lazy"}
        fetchPriority={large ? "high" : "auto"}
        className="w-[88%] rounded-md"
      />
      <Image
        src={project.phone.src}
        alt={project.phone.alt}
        sizes={large ? "(min-width: 1152px) 250px, 26vw" : "(min-width: 1024px) 165px, 26vw"}
        className={`absolute right-0 bottom-0 w-[26%] max-w-64 rounded-xl border-4 border-night sm:rounded-3xl sm:border-8 ${large ? "" : "lg:rounded-2xl lg:border-[6px]"}`}
      />
    </div>
  );
}
