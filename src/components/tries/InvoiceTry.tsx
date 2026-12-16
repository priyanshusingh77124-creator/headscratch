"use client";

import { useId, useState } from "react";
import type { Site } from "@/data/site";
import { formatINR } from "@/lib/format";
import { field } from "./styles";

export function InvoiceTry({ copy: t }: { copy: Site["tries"]["invoice"] }) {
  const id = useId();
  const [item, setItem] = useState(t.item);
  const [amount, setAmount] = useState(t.amount);
  const [rate, setRate] = useState(t.defaultRate);

  // Work in paise so halves of a rupee add up exactly
  const base = Math.round(Math.min(Math.max(Number(amount) || 0, 0), 1e9) * 100);
  const half = Math.round((base * rate) / 200);
  const lines: [string, number][] = [
    [t.before, base],
    [`${t.cgst} ${rate / 2}%`, half],
    [`${t.sgst} ${rate / 2}%`, half],
  ];

  return (
    <div>
      <p>{t.intro}</p>
      <div className="mt-3 grid items-end gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          {t.itemLabel}
          <input className={field} value={item} maxLength={60} onChange={(e) => setItem(e.target.value)} />
        </label>
        <label>
          {t.amountLabel}
          <input
            className={field}
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label htmlFor={`${id}-rate`}>
          {t.rateLabel}
          <select id={`${id}-rate`} className={`${field} h-[3.05rem]`} value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            {t.rates.map((r) => (
              <option key={r} value={r}>
                {r}%
              </option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-4 rounded-lg bg-white p-4 ring-1 ring-rule">
        <p className="font-bold break-words">{item || t.itemLabel}</p>
        <dl className="mt-2 tabular-nums">
          {lines.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4">
              <dt>{label}</dt>
              <dd>{formatINR(value / 100)}</dd>
            </div>
          ))}
          <div className="mt-2 flex justify-between gap-4 border-t border-rule pt-2 text-xl font-bold">
            <dt>{t.total}</dt>
            <dd>{formatINR((base + half * 2) / 100)}</dd>
          </div>
        </dl>
      </div>
      <p className="mt-3 text-base text-pencil">{t.note}</p>
    </div>
  );
}
