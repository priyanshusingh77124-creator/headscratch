import { site } from "@/data/site";

export function Process() {
  const { heading, steps } = site.process;
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <h2 className="text-4xl leading-tight font-bold tracking-[-0.01em] sm:text-5xl">{heading}</h2>
      <ol className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-5 lg:block">
            <span aria-hidden="true" className="w-8 text-5xl leading-none font-bold text-ink">
              {i + 1}
            </span>
            <div className="lg:mt-4">
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-1 text-pretty">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
