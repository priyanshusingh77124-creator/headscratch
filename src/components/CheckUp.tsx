"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { CheckReport, CheckResponse } from "@/app/api/check/route";
import type { Site } from "@/data/site";
import type { CheckResult } from "@/lib/check/analyse";
import { whatsappHref } from "@/lib/links";
import { buttonClass } from "./styles";
import { CheckForm } from "./CheckForm";

type Check = Site["check"];
type Props = { copy: Check; contact: Site["contact"]; newTab: string };

function wording(check: Check, { id, outcome, value = "" }: CheckResult) {
  const { title, advice } = check.results[id][outcome];
  return { title: title.replace("{value}", () => value), advice };
}

/** Reads the address from the link, so a result can be shared or bookmarked. */
export function CheckUp({ copy: check, contact, newTab }: Props) {
  const address = useSearchParams().get("url")?.trim() ?? "";
  const [answer, setAnswer] = useState<{ address: string; response: CheckResponse } | null>(null);
  const done = answer?.address === address ? answer.response : null;

  useEffect(() => {
    if (!address) return;
    const leaving = new AbortController();
    const finish = (response: CheckResponse) => !leaving.signal.aborted && setAnswer({ address, response });
    fetch(`/api/check?url=${encodeURIComponent(address)}`, { signal: leaving.signal })
      .then((r) => r.json() as Promise<CheckResponse>)
      .then(finish, () => finish({ problem: "refused" }));
    return () => leaving.abort();
  }, [address]);

  return (
    <>
      <CheckForm copy={check} address={address || undefined} />
      <div aria-live="polite" className="mt-10">
        {address && !done && <p className="text-xl text-pencil">{check.working}</p>}
        {done && "problem" in done && (
          <p className="max-w-[56ch] border-l-2 border-margin pl-5 text-xl leading-normal text-pretty">
            {check.problems[done.problem] ?? check.problems.refused}
          </p>
        )}
      </div>
      {done && "results" in done && <Report key={address} report={done} copy={check} contact={contact} newTab={newTab} />}
      {(done || !address) && <p className="mt-12 max-w-[66ch] text-base text-pretty text-pencil">{check.note}</p>}
    </>
  );
}

function Report({ report, ...shared }: Props & { report: CheckReport }) {
  const check = shared.copy;
  const heading = useRef<HTMLHeadingElement>(null);
  const good = report.results.filter((r) => r.good);
  const bad = report.results.filter((r) => !r.good);

  // Take keyboard and screen reader users to the result they asked for
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  return (
    <section>
      <h2 ref={heading} tabIndex={-1} className="text-2xl leading-snug outline-none! sm:text-3xl">
        <span className="block font-medium break-words">{report.address}</span>
        <span className="marker mt-2 inline-block text-5xl leading-tight font-bold sm:text-6xl">
          {check.score.replace("{good}", String(good.length)).replace("{total}", String(report.results.length))}
        </span>
      </h2>
      {report.thin && <p className="mt-5 max-w-[60ch] text-pretty text-pencil">{check.thin}</p>}

      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h3 className="text-2xl font-bold">{check.fixHeading}</h3>
          {bad.length === 0 ? (
            <p className="mt-4">{check.allGood}</p>
          ) : (
            <ul className="mt-4 border-b border-rule">
              {bad.map((r) => {
                const { title, advice } = wording(check, r);
                return (
                  <li key={r.id} className="flex gap-4 border-t border-rule py-4">
                    <Mark good={false} />
                    <div>
                      <p className="text-xl leading-snug font-bold">{title}</p>
                      <p className="mt-1 max-w-[56ch] text-pretty">{advice}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          {bad.length > 0 && <NextStep report={report} bad={bad} {...shared} />}
        </div>
        <div>
          <h3 className="text-2xl font-bold">{check.goodHeading}</h3>
          <ul className="mt-4 border-b border-rule">
            {good.map((r) => (
              <li key={r.id} className="flex gap-4 border-t border-rule py-3">
                <Mark good />
                <p className="min-w-0 break-words">{wording(check, r).title}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** A teacher's tick or cross. The headings above already say which is which. */
function Mark({ good }: { good: boolean }) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="mt-0.5 shrink-0">
      <path
        d={good ? "M3 15c2 1 4 4 5.500 7C11 14 16 7 24 3" : "M5 4c5 5 10 11 16 18M21 4C15 9 9 15 4 22"}
        fill="none"
        stroke={good ? "var(--color-ink)" : "var(--color-margin)"}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NextStep({ report, bad, copy: check, contact, newTab }: Props & { report: CheckReport; bad: CheckResult[] }) {
  const [copied, setCopied] = useState("");
  const list = bad.map((r) => `- ${wording(check, r).title}`).join("\n");
  const whatsapp = whatsappHref(contact, check.message.replace("{address}", () => report.address).replace("{list}", () => list));

  async function copyList() {
    try {
      await navigator.clipboard.writeText(`${report.address}\n${list}`);
      setCopied(check.copied);
    } catch {
      setCopied(check.copyFailed);
    }
    setTimeout(() => setCopied(""), 2500);
  }

  return (
    <div data-has-contact className="mt-10">
      <h3 className="text-2xl font-bold">{check.ctaHeading}</h3>
      <p className="mt-2 max-w-[50ch] text-pretty">{check.ctaText}</p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
        {whatsapp && (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${buttonClass} bg-ink text-white hover:bg-night`}>
            {check.ctaButton}
            <span className="sr-only"> {newTab}</span>
          </a>
        )}
        <button
          type="button"
          onClick={copyList}
          className="cursor-pointer py-3 font-semibold text-ink underline decoration-2 underline-offset-4 hover:text-night"
        >
          <span aria-live="polite">{copied || check.copy}</span>
        </button>
      </div>
    </div>
  );
}
