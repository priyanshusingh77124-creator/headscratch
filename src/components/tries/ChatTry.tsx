"use client";

import { useState } from "react";
import type { Site } from "@/data/site";

const bubble = "w-fit max-w-[85%] rounded-lg px-3.5 py-2";

export function ChatTry({ copy: t }: { copy: Site["tries"]["chat"] }) {
  const [asked, setAsked] = useState<number[]>([]);

  return (
    <div>
      <p>{t.intro}</p>
      <div aria-live="polite" className="mt-3 space-y-2">
        <p className={`${bubble} bg-white ring-1 ring-rule`}>{t.greeting}</p>
        {asked.map((i) => (
          <div key={i} className="space-y-2">
            <p className={`${bubble} ml-auto bg-ink text-white`}>{t.questions[i].ask}</p>
            <p className={`${bubble} bg-white ring-1 ring-rule`}>{t.questions[i].answer}</p>
          </div>
        ))}
      </div>
      <div role="group" aria-label={t.pick} className="mt-4 flex flex-wrap gap-2">
        {t.questions.map((q, i) => (
          <button
            key={q.ask}
            type="button"
            aria-disabled={asked.includes(i)}
            onClick={() => setAsked((a) => (a.includes(i) ? a : [...a, i]))}
            className="cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-base leading-snug font-semibold text-ink ring-1 ring-ink ring-inset hover:bg-white aria-disabled:cursor-default aria-disabled:font-normal aria-disabled:text-pencil aria-disabled:ring-rule"
          >
            {q.ask}
          </button>
        ))}
      </div>
    </div>
  );
}
