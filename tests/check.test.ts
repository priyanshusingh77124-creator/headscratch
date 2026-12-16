import assert from "node:assert/strict";
import { test } from "node:test";
import { isPublicAddress, parseAddress } from "../src/lib/check/address.ts";
import { analyse, readPage, robotsBlocksAll, type Fetched } from "../src/lib/check/analyse.ts";
import { open, OpenError } from "../src/lib/check/open.ts";

const good = `<!doctype html><html><head><title> Asha &amp; Co
 Bakery </title><meta name="description" content="Fresh bread"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta property="og:title" content="Asha"><meta property="og:image" content="/a.jpg"><script type="application/ld+json">{"a":"<h1>no</h1>"}</script></head>
<body><h1>Bread</h1><img src="a.jpg" alt=""><img src="b.jpg" alt="Loaf"><a href="https://wa.me/123">Order</a>${"<p>Fresh bread every day</p>".repeat(20)}</body></html>`;
const base: Fetched = { html: good, secure: true, waited: 200, robotsHeader: "", robotsTxt: "", hasSitemap: true };
const failed = (page: Partial<Fetched>) => analyse({ ...base, ...page }).results.filter((r) => !r.good).map((r) => `${r.id}:${r.outcome}`);

test("a well-made page passes everything", () => {
  assert.deepEqual(failed({}), []);
  assert.equal(analyse(base).results.length, 12);
  assert.equal(analyse(base).thin, false);
  assert.equal(readPage(good).title, "Asha & Co Bakery");
});

test("an empty page fails what it should", () => {
  const bad = failed({ html: "<html><body><div id=root></div><script>var a='<h1>x</h1><a href=tel:1>'</script></body></html>", secure: false, waited: 4000, hasSitemap: false });
  assert.deepEqual(bad, [
    "title:missing", "description:missing", "heading:missing", "structured:missing", "sitemap:missing",
    "secure:missing", "viewport:missing", "speed:slow", "contact:missing", "share:missing",
  ]);
  assert.equal(analyse({ ...base, html: "<div id=root></div>" }).thin, true);
});

test("only a missing alt counts against images", () => {
  const r = analyse({ ...base, html: `<img src=a><img src=b alt><img src=c alt="x"><img src=d aria-hidden=true>` }).results.find((x) => x.id === "images");
  assert.deepEqual(r, { id: "images", good: false, outcome: "missing", value: "1 of 4" });
});

test("either phone setting counts", () => {
  const viewport = (content: string) =>
    analyse({ ...base, html: `<meta name=viewport content="${content}">` }).results.find((r) => r.id === "viewport")?.good;
  assert.equal(viewport("width=device-width"), true);
  assert.equal(viewport("initial-scale=1,user-scalable=yes"), true);
  assert.equal(viewport("width=1024"), false);
  assert.equal(viewport("width=1200, initial-scale=0.5"), false);
});

test("titles inside drawings are ignored", () => {
  assert.equal(readPage("<svg><title>Logo</title></svg>").title, "");
  assert.equal(readPage("<title>Shop</title><svg><title>Logo</title></svg>").title, "Shop");
});

test("noindex and robots.txt blocks are spotted", () => {
  assert.deepEqual(failed({ robotsHeader: "noindex" }), ["indexable:missing"]);
  assert.deepEqual(failed({ html: good.replace("<head>", '<head><meta name="robots" content="NOINDEX, follow">') }), ["indexable:missing"]);
  assert.deepEqual(failed({ robotsTxt: "User-agent: *\nDisallow: /" }), ["indexable:blocked"]);
  assert.equal(robotsBlocksAll("User-agent: *\nDisallow: /admin\nDisallow:"), false);
  assert.equal(robotsBlocksAll("User-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nAllow: /"), false);
  assert.equal(robotsBlocksAll("User-agent: *\nDisallow: /\nUser-agent: Googlebot\nDisallow: /x"), false);
  assert.equal(robotsBlocksAll("User-agent: a\nUser-agent: *\nDisallow: / # all"), true);
});

test("addresses people type are understood", () => {
  assert.equal(parseAddress(" example.com ")?.href, "https://example.com/");
  assert.equal(parseAddress("http://example.com/a?b=1")?.href, "http://example.com/a?b=1");
  for (const bad of ["", "hello", "two words.com", "ftp://example.com", "javascript:alert(1)", "http://localhost", "https://u:p@example.com", "example.com:8080", "http://127.0.0.1", "http://2130706433", "http://0x7f.1", "http://[::1]", "http://metadata.google.internal", "http://printer.local", "file:///etc/passwd"]) {
    assert.equal(parseAddress(bad), null, bad);
  }
});

test("private network addresses are refused", () => {
  for (const a of ["127.0.0.1", "10.1.2.3", "172.20.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "255.255.255.255", "::1", "::", "::ffff:127.0.0.1", "::ffff:8.8.8.8", "fe80::1", "fd00::1", "64:ff9b::a00:1", "2002:7f00:1::", "2001:db8::1", "nonsense"]) {
    assert.equal(isPublicAddress(a), false, a);
  }
  for (const a of ["8.8.8.8", "76.76.21.21", "172.15.0.1", "172.32.0.1", "2606:4700:4700::1111"]) assert.equal(isPublicAddress(a), true, a);
});

test("a name that points at this computer is refused", { timeout: 15_000 }, async () => {
  const problem = await open(new URL("http://localtest.me")).then(() => "opened", (e: OpenError) => e.problem);
  assert.ok(["private", "notfound"].includes(problem), problem);
});
