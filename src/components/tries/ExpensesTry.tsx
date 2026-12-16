"use client";

import { useId, useState } from "react";
import type { Site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { field, smallButton } from "./styles";

type Entry = { text: string; item: string; amount: number | null };

/** "diesel 800" or "800 for diesel" -> item and amount. Amount is null when there's no number. */
function parse(text: string): Entry {
  const match = text.replace(/,/g, "").match(/[0-9]+(?:[.][0-9]{1,2})?/);
  if (!match) return { text, item: "", amount: null };
  const item = text
    .replace(/,/g, "")
    .replace(match[0], " ")
    .replace(/₹|[/]-|(^|\s)(rs[.]?|rupees|for|on)(?=\s|$)/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return { text, item: item || "expense", amount: Number(match[0]) };
}

const bubble = "w-fit max-w-[85%] rounded-lg px-3.5 py-2 break-words";

export function ExpensesTry({ copy: t }: { copy: Site["tries"]["expenses"] }) {
  const id = useId();
  const [text, setText] = useState(t.example);
  const [entries, setEntries] = useState<Entry[]>([]);
  const total = entries.reduce((sum, e) => sum + Math.round((e.amount ?? 0) * 100), 0) / 100;

  return (
    <div>
      <p>{t.intro}</p>
      <div aria-live="polite" className={entries.length ? "mt-3 space-y-2" : ""}>
        {entries.map((e, i) => (
          <div key={i} className="space-y-2">
            <p className={`${bubble} ml-auto bg-ink text-white`}>{e.text}</p>
            <p className={`${bubble} bg-white ring-1 ring-rule`}>
              {e.amount === null
                ? t.help
                : t.saved.replace("{item}", () => e.item).replace("{amount}", () => formatINR(e.amount ?? 0))}
            </p>
          </div>
        ))}
        {total > 0 && <p className="pt-1 font-bold">{t.total.replace("{amount}", () => formatINR(total))}</p>}
      </div>
      <form
        className="mt-4 flex items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim()) return;
          setEntries((list) => [...list, parse(text.trim())]);
          setText("");
        }}
      >
        <label htmlFor={id} className="min-w-0 flex-1">
          {t.inputLabel}
          <input
            id={id}
            className={field}
            value={text}
            maxLength={60}
            autoComplete="off"
            onChange={(e) => setText(e.target.value)}
          />
        </label>
        <button type="submit" className={smallButton}>
          {t.send}
        </button>
      </form>
    </div>
  );
}
