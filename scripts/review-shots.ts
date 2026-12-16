/**
 * Review screenshots for the home hero (reel held on one frame) and the pages that have no reference mockup, at
 * 360, 390, 430, 768 and 1440 px. Also checks, on phones, that the hero's headline, copy and first button sit
 * within the first screen and that the chapter strip doesn't overlap the text.
 *
 * Usage: pnpm build && pnpm start   (in another terminal)
 *        pnpm review-shots          BASE_URL defaults to http://localhost:3000
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = path.resolve("visual-diffs/review");

const VIEWPORTS = [
  { label: "360", width: 360, height: 740 },
  { label: "390", width: 390, height: 844 },
  { label: "430", width: 430, height: 932 },
  { label: "768", width: 768, height: 1024 },
  { label: "1440", width: 1440, height: 900 },
];
/** Smallest common phone screen, checked for the first-screen rule only. */
const SMALL_PHONE = { label: "360x640", width: 360, height: 640 };

const PAGES = [
  "/insights/spotify-gamr-music-meets-gaming",
  "/insights/lab-opens-university-of-lagos",
  "/insights/afrodrive-roblox",
  "/publishing/pitch",
  "/privacy",
  "/terms",
  "/this-page-does-not-exist",
];

/** Reel frame used for the hero screenshots: the cosplayer mid-match. */
const REEL_FRAME_S = 1.4;

const FREEZE = "*, *::before, *::after { transition: none !important; animation: none !important; }";

type Rect = { top: number; bottom: number; left: number; right: number };
const overlaps = (a: Rect, b: Rect) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

async function main() {
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const report: string[] = [
    "| Viewport | Bottom of first button | Screen height | Fits first screen | Strip clear of text |",
    "|---|---|---|---|---|",
  ];
  let failed = false;

  for (const vp of [SMALL_PHONE, ...VIEWPORTS]) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(BASE_URL + "/", { waitUntil: "load" });
    await page.addStyleTag({ content: FREEZE });
    // Hold the reel on a fixed frame so every run screenshots the same picture.
    await page.waitForFunction(() => Array.from(document.querySelectorAll<HTMLImageElement>("section:has([data-hero-content]) img")).every((img) => img.complete));
    await page.evaluate(`(async () => {
      const v = document.querySelector("section:has([data-hero-content]) video");
      if (!v) return;
      v.pause();
      v.preload = "auto";
      await new Promise((r) => { v.addEventListener("seeked", r, { once: true }); v.currentTime = ${REEL_FRAME_S}; });
      v.style.opacity = "1";
    })()`);
    await page.mouse.move(0, 0);
    await page.waitForTimeout(150);
    // Passed as a string: tsx's keepNames helpers don't exist inside the page.
    const m = (await page.evaluate(`(() => {
      const box = (el) => { const b = el.getBoundingClientRect(); return { top: b.top, bottom: b.bottom, left: b.left, right: b.right }; };
      const content = document.querySelector("[data-hero-content]");
      const parts = [content.querySelector("h1"), content.querySelector("p"), content.querySelector("a")].map(box);
      const controls = box(document.querySelector("[data-hero-strip]"));
      return { parts, controls, firstButtonBottom: parts[2].bottom, height: window.innerHeight };
    })()`)) as { parts: Rect[]; controls: Rect; firstButtonBottom: number; height: number };
    const fits = m.firstButtonBottom <= m.height;
    const clear = !m.parts.some((p) => overlaps(p, m.controls));
    const isPhone = vp.width < 761;
    if (isPhone && (!fits || !clear)) failed = true;
    if (!clear) failed = true;
    report.push(
      `| ${vp.label} | ${Math.round(m.firstButtonBottom)}px | ${m.height}px | ${fits ? "yes" : isPhone ? "NO" : "no (desktop)"} | ${clear ? "yes" : "NO"} |`,
    );
    if (vp !== SMALL_PHONE) {
      await page.screenshot({ path: path.join(OUT, `home-hero-${vp.label}.png`) });
    }
    await context.close();
  }

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    for (const route of PAGES) {
      await page.goto(BASE_URL + route, { waitUntil: "load" });
      await page.addStyleTag({ content: FREEZE });
      await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => i.setAttribute("loading", "eager")));
      await page.waitForFunction(() => Array.from(document.images).every((img) => img.complete));
      const name = route.replace(/^\//, "").replace(/\//g, "_") || "home";
      await page.screenshot({ path: path.join(OUT, `${name}-${vp.label}.png`), fullPage: true });
    }
    await context.close();
  }

  await browser.close();
  writeFileSync(path.join(OUT, "hero-fit.md"), report.join("\n") + "\n");
  console.log(report.join("\n"));
  if (failed) {
    console.error("\nHero text does not fit the first screen, or the chapter strip overlaps it.");
    process.exit(1);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
