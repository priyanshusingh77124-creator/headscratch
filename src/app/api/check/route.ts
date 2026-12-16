import type { NextRequest } from "next/server";
import { parseAddress } from "@/lib/check/address";
import { analyse, type CheckResult } from "@/lib/check/analyse";
import { open, OpenError, type Opened } from "@/lib/check/open";

export type CheckProblem = "invalid" | "busy" | "blocked" | "broken" | "notpage" | OpenError["problem"];
export type CheckReport = { address: string; results: CheckResult[]; thin: boolean };
export type CheckResponse = CheckReport | { problem: CheckProblem };

const LIMIT = 12;
const WINDOW = 60_000;
/** Checks per visitor in the last minute. Kept per server, which is enough to stop casual overuse. */
const recent = new Map<string, number[]>();

function tooMany(visitor: string): boolean {
  const now = Date.now();
  if (recent.size > 5000) recent.clear();
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < WINDOW);
  times.push(now);
  recent.set(visitor, times);
  return times.length > LIMIT;
}

const reply = (body: CheckResponse, status = 200) =>
  Response.json(body, {
    status,
    headers: { "cache-control": "results" in body ? "public, max-age=0, s-maxage=120" : "no-store", "x-robots-tag": "noindex" },
  });

/** Opens the page, trying plain http only when the visitor didn't ask for https. */
async function openPage(address: URL, typed: string): Promise<Opened> {
  const canRetry = !/^https?:/i.test(typed.trim());
  try {
    return await open(address, canRetry ? { timeout: 6000 } : undefined);
  } catch (error) {
    const worthIt = error instanceof OpenError && ["refused", "certificate", "timeout"].includes(error.problem);
    if (!canRetry || !worthIt) throw error;
    const plain = new URL(address);
    plain.protocol = "http:";
    return open(plain).catch(() => {
      throw error;
    });
  }
}

const small = (url: URL) => open(url, { timeout: 4000, maxBytes: 200_000 }).catch(() => null);

export async function GET(request: NextRequest) {
  const typed = request.nextUrl.searchParams.get("url") ?? "";
  const address = parseAddress(typed);
  if (!address) return reply({ problem: "invalid" }, 400);
  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local")) return reply({ problem: "busy" }, 429);

  let page: Opened;
  try {
    page = await openPage(address, typed);
  } catch (error) {
    return reply({ problem: error instanceof OpenError ? error.problem : "refused" });
  }
  if ([401, 403, 406, 429, 503].includes(page.status)) return reply({ problem: "blocked" });
  if (page.status >= 400) return reply({ problem: "broken" });
  const type = page.headers["content-type"] ?? "";
  if (type ? !/html/i.test(type) : !/<html/i.test(page.body)) return reply({ problem: "notpage" });

  const [robots, sitemap] = await Promise.all([
    small(new URL("/robots.txt", page.url)),
    small(new URL("/sitemap.xml", page.url)),
  ]);
  const robotsTxt = robots?.status === 200 && !/<html/i.test(robots.body) ? robots.body : "";
  const robotsHeader = page.headers["x-robots-tag"];

  return reply({
    address: page.url.hostname + (page.url.pathname === "/" ? "" : page.url.pathname),
    ...analyse({
      html: page.body,
      secure: page.url.protocol === "https:",
      waited: page.waited,
      robotsHeader: Array.isArray(robotsHeader) ? robotsHeader.join(",") : (robotsHeader ?? ""),
      robotsTxt,
      hasSitemap: /^\s*sitemap\s*:/im.test(robotsTxt) || (sitemap?.status === 200 && /<(urlset|sitemapindex)\b/i.test(sitemap.body)),
    }),
  });
}
