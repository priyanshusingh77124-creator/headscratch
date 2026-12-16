import Image from "next/image";
import type { Project } from "@/data/site";

/** Laptop screenshot with the phone version overlapping its corner. Large is for the top of a case study. */
export function ProjectShots({ project, large = false }: { project: Project; large?: boolean }) {
  const { desktop, phone, phone2 } = project;
  if (!desktop) {
    return (
      <div className={`flex items-start gap-4 sm:gap-6 ${large ? "max-w-2xl" : "max-w-md"}`}>
        {[phone, phone2].map(
          (shot, i) =>
            shot && (
              <Image
                key={shot.src.src}
                src={shot.src}
                alt={shot.alt}
                sizes={large ? "(min-width: 640px) 324px, 43vw" : "(min-width: 640px) 212px, 43vw"}
                loading={large ? "eager" : "lazy"}
                fetchPriority={large && i === 0 ? "high" : "auto"}
                className={`w-0 min-w-0 flex-1 rounded-2xl border-4 border-night object-cover object-top sm:rounded-3xl sm:border-8 ${large ? "" : "aspect-[5/8]"} ${i ? "mt-8 sm:mt-12" : ""}`}
              />
            ),
        )}
      </div>
    );
  }
  return (
    <div className="relative pb-10 sm:pb-14">
      <Image
        src={desktop.src}
        alt={desktop.alt}
        sizes={large ? "(min-width: 1152px) 960px, 88vw" : "(min-width: 1152px) 560px, (min-width: 1024px) 50vw, 88vw"}
        loading={large ? "eager" : "lazy"}
        fetchPriority={large ? "high" : "auto"}
        className="w-[88%] rounded-md"
      />
      <Image
        src={phone.src}
        alt={phone.alt}
        sizes={large ? "(min-width: 1152px) 250px, 26vw" : "(min-width: 1024px) 165px, 26vw"}
        className={`absolute right-0 bottom-0 w-[26%] max-w-64 rounded-xl border-4 border-night sm:rounded-3xl sm:border-8 ${large ? "" : "lg:rounded-2xl lg:border-[6px]"}`}
      />
    </div>
  );
}
