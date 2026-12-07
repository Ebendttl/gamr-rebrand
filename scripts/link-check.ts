/**
 * Crawls every page in the sitemap (and any internal page they link to) and checks that every link and CTA
 * resolves: internal routes return 200, #anchors exist on the target page, external links respond. Also flags
 * leftover placeholder text and any email address other than info@gamr.africa.
 *
 * Usage: pnpm build && pnpm start   (in another terminal)
 *        pnpm link-check           BASE_URL defaults to http://localhost:3000
 */
const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const PUBLIC_EMAIL = "info@gamr.africa";
const PLACEHOLDERS = [/lorem ipsum/i, /\bTBD\b/, /\bunannounced\b/i, /\[(?:insert|placeholder|tbc)[^\]]*\]/i, /coming soon/i];
const PENDING_TODO = /\[?TODO\b[^\]]*\]?/gi;

type Page = { status: number; html: string; ids: Set<string> };
const pages = new Map<string, Page>();
const externals = new Map<string, number | string>();
const problems: string[] = [];
const pendingTodos: string[] = [];

const text = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");

async function load(route: string): Promise<Page> {
  const cached = pages.get(route);
  if (cached) return cached;
  const res = await fetch(BASE_URL + route, { redirect: "follow" });
  const html = await res.text();
  const ids = new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]!));
  const page = { status: res.status, html, ids };
  pages.set(route, page);
  return page;
}

async function checkExternal(url: string) {
  if (externals.has(url)) return;
  try {
    let res = await fetch(url, { method: "HEAD", redirect: "follow", signal: AbortSignal.timeout(15_000) });
    // Some sites refuse HEAD; retry with GET before reporting.
    if (res.status >= 400) res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(15_000) });
    externals.set(url, res.status);
  } catch (e) {
    externals.set(url, String((e as Error).message));
  }
}

async function main() {
  const sitemap = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();
  const queue = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]!).pathname);
  const seen = new Set(queue);
  let links = 0;

  while (queue.length) {
    const route = queue.shift()!;
    const page = await load(route);
    if (page.status !== 200) {
      problems.push(`${route}: returns ${page.status}`);
      continue;
    }
    const body = text(page.html);
    for (const pattern of PLACEHOLDERS) if (pattern.test(body)) problems.push(`${route}: placeholder text matches ${pattern}`);
    for (const m of body.matchAll(PENDING_TODO)) pendingTodos.push(`${route}: ${m[0]}`);
    for (const m of page.html.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g)) {
      if (m[0] !== PUBLIC_EMAIL && !m[0].endsWith("@2x.png")) problems.push(`${route}: exposes email ${m[0]}`);
    }

    for (const m of page.html.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
      const href = m[1]!.replace(/&amp;/g, "&");
      links++;
      if (href === "" || href === "#") {
        problems.push(`${route}: empty link`);
      } else if (href.startsWith("mailto:")) {
        if (href !== `mailto:${PUBLIC_EMAIL}`) problems.push(`${route}: mailto ${href}`);
      } else if (href.startsWith("tel:")) {
        // Phone links are checked by eye; the number is on the stand-in list in the README.
      } else if (/^https?:\/\//.test(href)) {
        await checkExternal(href);
      } else if (href.startsWith("/") || href.startsWith("#")) {
        const url = new URL(href, BASE_URL + route);
        const target = url.pathname;
        const targetPage = await load(target);
        if (targetPage.status !== 200) problems.push(`${route}: link to ${href} returns ${targetPage.status}`);
        else if (url.hash && !targetPage.ids.has(decodeURIComponent(url.hash.slice(1)))) {
          problems.push(`${route}: link to ${href}, but ${target} has no id="${url.hash.slice(1)}"`);
        }
        if (!seen.has(target) && targetPage.status === 200) {
          seen.add(target);
          queue.push(target);
        }
      } else {
        problems.push(`${route}: unexpected link ${href}`);
      }
    }
  }

  for (const [url, status] of externals) {
    if (typeof status !== "number" || status >= 400) problems.push(`external ${url}: ${status}`);
  }

  console.log(`Checked ${seen.size} pages, ${links} links, ${externals.size} external URLs.`);
  for (const [url, status] of externals) console.log(`  ${status}  ${url}`);
  if (pendingTodos.length) {
    console.log(`\n${pendingTodos.length} intentional TODO(s) pending team fill-in:\n${pendingTodos.map((t) => `  - ${t}`).join("\n")}`);
  }
  if (problems.length) {
    console.error(`\n${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
    process.exit(1);
  }
  console.log("\nNo broken links, missing anchors, unexpected placeholder text or exposed addresses.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
