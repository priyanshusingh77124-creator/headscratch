"use client";

import { useState } from "react";
import type { Site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { smallButton } from "./styles";

type Row = [string, string, string];

const titleCase = (s: string) =>
  s.trim().toLowerCase().replace(/(^|\s)[a-z]/g, (letter) => letter.toUpperCase());

/** Tidies names, cities and amounts, then drops rows that turn out the same. */
function tidy(rows: Row[]): Row[] {
  const seen = new Map<string, Row>();
  for (const [name, city, amount] of rows) {
    const row: Row = [titleCase(name), titleCase(city), formatINR(Number(amount.replace(/[^0-9]/g, "")))];
    seen.set(row.join("|"), row);
  }
  return [...seen.values()];
}

export function CleanupTry({ copy: t }: { copy: Site["tries"]["cleanup"] }) {
  const [clean, setClean] = useState(false);
  const rows = clean ? tidy(t.rows) : t.rows;

  return (
    <div>
      <p>{t.intro}</p>
      <table className="mt-3 w-full bg-white text-left text-base ring-1 ring-rule">
        <thead>
          <tr>
            {t.columns.map((c) => (
              <th key={c} scope="col" className="px-3 py-2 font-bold last:text-right">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-t border-rule">
              {row.map((cell, i) => (
                <td key={i} className="px-3 py-2 tabular-nums last:text-right">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status" className={clean ? "mt-3" : ""}>
        {clean && t.result.replace("{before}", String(t.rows.length)).replace("{after}", String(rows.length))}
      </p>
      <button type="button" className={`${smallButton} mt-4`} onClick={() => setClean((v) => !v)}>
        {clean ? t.reset : t.clean}
      </button>
    </div>
  );
}
