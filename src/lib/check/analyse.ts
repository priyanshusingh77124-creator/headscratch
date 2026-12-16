import { Parser } from "htmlparser2";

/** Everything the check-up looks at. Wording for each result is in `check.results` in src/data/site.ts. */
export type CheckId =
  | "indexable"
  | "title"
  | "description"
  | "heading"
  | "structured"
  | "sitemap"
  | "secure"
  | "viewport"
  | "speed"
  | "images"
  | "contact"
  | "share";

export type CheckResult = { id: CheckId; good: boolean; outcome: string; value?: string };

export type PageFacts = {
  title: string;
  description: string;
  viewport: string;
  robots: string;
  headings: number;
  images: number;
  imagesWithoutAlt: number;
  structured: boolean;
  contact: boolean;
  shareTitle: boolean;
  shareImage: boolean;
  /** Length of the readable text, to spot pages that are only filled in by JavaScript */
  textLength: number;
};

const CONTACT_LINK = /^(tel:|mailto:|sms:|whatsapp:|https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|m\.me)\b)/i;
const CONTACT_FIELD = /^(email|tel)$/;

/** Reads the facts out of a page's HTML in a single pass. */
export function readPage(html: string): PageFacts {
  const facts: PageFacts = {
    title: "",
    description: "",
    viewport: "",
    robots: "",
    headings: 0,
    images: 0,
    imagesWithoutAlt: 0,
    structured: false,
    contact: false,
    shareTitle: false,
    shareImage: false,
    textLength: 0,
  };
  const open: string[] = [];
  const parser = new Parser({
    onopentag(name, attrs) {
      open.push(name);
      if (name === "meta") {
        const key = (attrs.name ?? attrs.property ?? "").toLowerCase();
        const content = (attrs.content ?? "").trim();
        if (key === "description") facts.description ||= content;
        else if (key === "viewport") facts.viewport ||= content;
        else if (key === "robots" || key === "googlebot") facts.robots += ` ${content.toLowerCase()}`;
        else if (key === "og:title") facts.shareTitle ||= content !== "";
        else if (key === "og:image" || key === "og:image:url") facts.shareImage ||= content !== "";
      } else if (name === "h1") facts.headings++;
      else if (name === "img") {
        facts.images++;
        // An empty alt is right for decoration. Only a missing one is a mistake.
        if (attrs.alt === undefined && attrs["aria-hidden"] !== "true" && attrs.role !== "presentation") {
          facts.imagesWithoutAlt++;
        }
      } else if (name === "script") facts.structured ||= attrs.type?.toLowerCase() === "application/ld+json";
      else if (name === "a") facts.contact ||= CONTACT_LINK.test((attrs.href ?? "").trim());
      else if (name === "textarea") facts.contact = true;
      else if (name === "input") facts.contact ||= CONTACT_FIELD.test((attrs.type ?? "").toLowerCase());
      if ("itemscope" in attrs) facts.structured = true;
    },
    ontext(text) {
      const parent = open.at(-1);
      // A <title> inside an inline drawing isn't the page's title
      if (parent === "title" && !open.includes("svg")) facts.title += text;
      else if (parent !== "script" && parent !== "style" && parent !== "noscript") facts.textLength += text.trim().length;
    },
    onclosetag(name) {
      const at = open.lastIndexOf(name);
      if (at >= 0) open.length = at;
    },
  });
  parser.end(html);
  facts.title = facts.title.replace(/\s+/g, " ").trim();
  return facts;
}

/** True when robots.txt shuts search engines out of the whole site. */
export function robotsBlocksAll(robots: string): boolean {
  const groups: { agents: string[]; rules: [string, string][] }[] = [];
  let current: (typeof groups)[number] | undefined;
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "");
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (key === "user-agent") {
      if (!current || current.rules.length) groups.push((current = { agents: [], rules: [] }));
      current.agents.push(value.toLowerCase());
    } else if (current && (key === "allow" || key === "disallow")) current.rules.push([key, value]);
  }
  const google = groups.filter((g) => g.agents.includes("googlebot"));
  const rules = (google.length ? google : groups.filter((g) => g.agents.includes("*"))).flatMap((g) => g.rules);
  const everything = (value: string) => value === "/" || value === "/*";
  return (
    rules.some(([key, value]) => key === "disallow" && everything(value)) &&
    !rules.some(([key, value]) => key === "allow" && (everything(value) || value === "/$"))
  );
}

export type Fetched = {
  html: string;
  secure: boolean;
  /** Milliseconds until the server started to answer */
  waited: number;
  robotsHeader: string;
  robotsTxt: string;
  hasSitemap: boolean;
};

const seconds = (ms: number) => (ms < 950 ? "less than a second" : `${(ms / 1000).toFixed(1)} seconds`);
const shorten = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);

export function analyse(page: Fetched): { results: CheckResult[]; thin: boolean } {
  const f = readPage(page.html);
  const noindex = /\b(noindex|none)\b/.test(`${f.robots} ${page.robotsHeader.toLowerCase()}`);
  const blocked = robotsBlocksAll(page.robotsTxt);
  const ok = (id: CheckId, good: boolean, bad = "missing", value?: string): CheckResult => ({
    id,
    good,
    outcome: good ? "ok" : bad,
    ...(value && { value }),
  });

  return {
    results: [
      ok("indexable", !noindex && !blocked, blocked ? "blocked" : "missing"),
      ok("title", f.title !== "", "missing", shorten(f.title, 70)),
      ok("description", f.description !== ""),
      ok("heading", f.headings > 0),
      ok("structured", f.structured),
      ok("sitemap", page.hasSitemap),
      ok("secure", page.secure),
      // Either setting makes a phone use its own width
      ok("viewport", /width\s*=\s*device-width|initial-scale\s*=\s*1(\.0*)?\b/i.test(f.viewport)),
      ok("speed", page.waited <= 1800, "slow", seconds(page.waited)),
      f.images === 0
        ? { id: "images", good: true, outcome: "none" }
        : ok("images", f.imagesWithoutAlt === 0, "missing", f.imagesWithoutAlt ? `${f.imagesWithoutAlt} of ${f.images}` : undefined),
      ok("contact", f.contact),
      ok("share", f.shareTitle && f.shareImage),
    ],
    thin: f.textLength < 250,
  };
}
