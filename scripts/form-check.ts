/**
 * End-to-end form check in a real browser: the multi-step pitch (with an upload) reaches the success state,
 * inline errors keep typed input, and invalid uploads are caught before sending.
 *
 * Usage: pnpm dev   (without RESEND_API_KEY, submissions are logged instead of emailed)
 *        pnpm form-check     BASE_URL defaults to http://localhost:3000
 */
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium, expect, type Page } from "playwright/test";

const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000";
const dir = mkdtempSync(path.join(tmpdir(), "gamr-form-check-"));
const deck = path.join(dir, "deck.pdf");
const notes = path.join(dir, "notes.txt");
writeFileSync(deck, "%PDF-1.4\n% test deck\n");
writeFileSync(notes, "not a document");

const results: string[] = [];
async function step(name: string, fn: () => Promise<void>) {
  await fn();
  results.push(`ok  ${name}`);
  console.log(`ok  ${name}`);
}

/** The server drops anything sent within 3 s of opening the form, as a bot would. */
const humanPause = (page: Page) => page.waitForTimeout(3200);

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  await step("pitch: Next on an empty step shows inline errors and focuses the first field", async () => {
    await page.goto(`${BASE_URL}/publishing/pitch`);
    await page.getByRole("button", { name: /Next: The game/ }).click();
    await expect(page.getByText("Enter your studio or team name.")).toBeVisible();
    await expect(page.getByLabel("Studio or team name", { exact: true })).toBeFocused();
    await expect(page.getByText("Step 1 of 5")).toBeVisible();
  });

  await step("pitch: five steps keep their input and reach the success state", async () => {
    await page.getByLabel("Studio or team name", { exact: true }).fill("Test Studio");
    await page.getByLabel("Your name", { exact: true }).fill("Ada Test");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await page.getByLabel("Team", { exact: true }).fill("Two developers and an artist.");
    await page.getByRole("button", { name: /Next: The game/ }).click();
    await expect(page.getByRole("heading", { name: "The game" })).toBeFocused();

    await page.getByLabel("Game title", { exact: true }).fill("Test Game");
    await page.getByLabel("One-sentence hook", { exact: true }).fill("A test game about tests.");
    await page.getByLabel("Target audience", { exact: true }).fill("Testers");
    await page.getByRole("button", { name: /Next: Deck/ }).click();
    await expect(page.getByText("Choose at least one platform.")).toBeVisible();
    await page.getByLabel("Roblox", { exact: true }).check();
    await page.getByRole("button", { name: /Next: Deck/ }).click();

    await page.getByLabel("Pitch deck (upload)", { exact: true }).setInputFiles(deck);
    await page.getByLabel("Gameplay video link", { exact: true }).fill("https://www.youtube.com/watch?v=test");
    await page.getByLabel("Private playable build link", { exact: true }).fill("https://example.com/build");
    await page.getByRole("button", { name: /Next: Plan/ }).click();

    await page.getByLabel("Roadmap, budget and funding request", { exact: true }).fill("Six months, ₦10m.");
    await page.getByLabel("Playtesting and QA", { exact: true }).check();
    await page.getByRole("button", { name: /Next: Ownership/ }).click();

    // Going back keeps what was typed.
    await page.getByRole("button", { name: "Back" }).click();
    await expect(page.getByLabel("Roadmap, budget and funding request", { exact: true })).toHaveValue("Six months, ₦10m.");
    await page.getByRole("button", { name: /Next: Ownership/ }).click();

    await page.getByLabel(/We own, or have the rights to/).check();
    await page.getByLabel(/I agree to the/).check();
    await humanPause(page);
    await page.getByRole("button", { name: "Send Pitch" }).click();
    await expect(page.getByRole("status")).toContainText("Your pitch is on its way");
    await expect(page.getByRole("status")).toBeFocused();
  });

  await step("contact: an invalid email shows an inline error and keeps the rest of the input", async () => {
    await page.goto(`${BASE_URL}/contact?intent=press`);
    await expect(page.getByLabel("I want to…", { exact: true })).toHaveValue("press");
    await page.getByLabel("Your name", { exact: true }).fill("Ada Test");
    await page.getByLabel("Email", { exact: true }).fill("not-an-email");
    await page.getByLabel("Message", { exact: true }).fill("Hello");
    await page.getByLabel(/I agree to the/).check();
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText("Enter a valid email address.")).toBeVisible();
    await expect(page.getByLabel("Email", { exact: true })).toBeFocused();
    await expect(page.getByLabel("Your name", { exact: true })).toHaveValue("Ada Test");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("Hello");
    await page.getByLabel("Email", { exact: true }).fill("ada@example.com");
    await humanPause(page);
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("status")).toContainText("on its way");
  });

  await step("brief: a non-document upload is rejected before sending", async () => {
    await page.goto(`${BASE_URL}/for-brands#brief`);
    await page.getByLabel("Existing brief (upload)", { exact: true }).setInputFiles(notes);
    await page.getByRole("button", { name: "Send Brief" }).click();
    await expect(page.getByText("Upload a PDF, PowerPoint, Word or Keynote file.")).toBeVisible();
  });

  await step("consent links to /privacy", async () => {
    await expect(page.getByRole("link", { name: "privacy policy" })).toHaveAttribute("href", "/privacy");
  });

  // No-JS checks: disable JavaScript and verify every form submits via POST /api/enquiry with 303 and nothing in the URL.
  const noJsContext = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJsPage = await noJsContext.newPage();

  const attachTracker = (target: Page) => {
    const requests: { method: string; url: string }[] = [];
    const apiStatuses: number[] = [];
    target.on("request", (req) => requests.push({ method: req.method(), url: req.url() }));
    target.on("response", (res) => {
      if (new URL(res.url()).pathname === "/api/enquiry") apiStatuses.push(res.status());
    });
    return { requests, apiStatuses };
  };

  await step("no-JS contact: renders method=post action=/api/enquiry, submits POST, 303 redirects with no user data in URL", async () => {
    const { requests, apiStatuses } = attachTracker(noJsPage);
    await noJsPage.goto(`${BASE_URL}/contact`);
    const form = noJsPage.locator('form[action="/api/enquiry"]');
    await expect(form).toHaveAttribute("method", /post/i);
    await noJsPage.getByLabel("I want to…", { exact: true }).selectOption("press");
    await noJsPage.getByLabel("Your name", { exact: true }).fill("NoJS Tester");
    await noJsPage.getByLabel("Email", { exact: true }).fill("nojs@example.com");
    await noJsPage.getByLabel("Message", { exact: true }).fill("Testing without JavaScript");
    await noJsPage.getByLabel(/I agree to the/).check();
    await Promise.all([noJsPage.waitForURL(/\/enquiry\/(sent|error)/), noJsPage.getByRole("button", { name: "Send Message" }).click()]);

    expect(requests.some((r) => r.method === "POST" && new URL(r.url).pathname === "/api/enquiry")).toBe(true);
    expect(requests.filter((r) => r.method === "GET" && new URL(r.url).pathname === "/contact" && new URL(r.url).search !== "")).toEqual(
      [],
    );
    expect(apiStatuses).toContain(303);
    expect(noJsPage.url()).toContain("/enquiry/sent?form=contact");
    expect(noJsPage.url()).not.toContain("nojs@example.com");
    expect(noJsPage.url()).not.toContain("NoJS");
    expect(noJsPage.url()).not.toContain("Testing");
    await expect(noJsPage.getByRole("heading", { name: "Received." })).toBeVisible();
  });

  await step("no-JS contact (invalid): submits POST, 303 redirects to error page with no user data in URL", async () => {
    const { requests, apiStatuses } = attachTracker(noJsPage);
    await noJsPage.goto(`${BASE_URL}/contact`);
    await noJsPage.getByLabel("Your name", { exact: true }).fill("Secret Name");
    await Promise.all([noJsPage.waitForURL(/\/enquiry\/error/), noJsPage.getByRole("button", { name: "Send Message" }).click()]);

    expect(requests.some((r) => r.method === "POST" && new URL(r.url).pathname === "/api/enquiry")).toBe(true);
    expect(apiStatuses).toContain(303);
    expect(noJsPage.url()).toContain("/enquiry/error");
    expect(noJsPage.url()).not.toContain("Secret");
  });

  await step(
    "no-JS brief: renders method=post action=/api/enquiry, submits multipart POST, 303 redirects with no user data in URL",
    async () => {
      const { requests, apiStatuses } = attachTracker(noJsPage);
      await noJsPage.goto(`${BASE_URL}/for-brands#brief`);
      const form = noJsPage.locator('form[action="/api/enquiry"]');
      await expect(form).toHaveAttribute("method", /post/i);
      await noJsPage.getByLabel("Company or agency", { exact: true }).fill("NoJS Brand");
      await noJsPage.getByLabel("Your name", { exact: true }).fill("Ada Brief");
      await noJsPage.getByLabel("Email", { exact: true }).fill("brief@example.com");
      await noJsPage.getByLabel("Objective", { exact: true }).fill("Launch campaign without JS");
      await noJsPage.getByLabel("Existing brief (upload)", { exact: true }).setInputFiles(deck);
      await noJsPage.getByLabel(/I agree to the/).check();
      await Promise.all([noJsPage.waitForURL(/\/enquiry\/(sent|error)/), noJsPage.getByRole("button", { name: "Send Brief" }).click()]);

      expect(requests.some((r) => r.method === "POST" && new URL(r.url).pathname === "/api/enquiry")).toBe(true);
      expect(
        requests.filter((r) => r.method === "GET" && new URL(r.url).pathname === "/for-brands" && new URL(r.url).search !== ""),
      ).toEqual([]);
      expect(apiStatuses).toContain(303);
      expect(noJsPage.url()).toContain("/enquiry/sent?form=brief");
      expect(noJsPage.url()).not.toContain("NoJS");
      expect(noJsPage.url()).not.toContain("brief@example.com");
      await expect(noJsPage.getByRole("heading", { name: "Received." })).toBeVisible();
    },
  );

  await step(
    "no-JS pitch: renders method=post action=/api/enquiry, shows all fields via noscript, submits POST with nothing in query string",
    async () => {
      const { requests, apiStatuses } = attachTracker(noJsPage);
      await noJsPage.goto(`${BASE_URL}/publishing/pitch`);
      const form = noJsPage.locator('form[action="/api/enquiry"]');
      await expect(form).toHaveAttribute("method", /post/i);
      await noJsPage.getByLabel("Studio or team name", { exact: true }).fill("NoJS Studio");
      await noJsPage.getByLabel("Your name", { exact: true }).fill("Ada Pitch");
      await noJsPage.getByLabel("Email", { exact: true }).fill("pitch@example.com");
      await noJsPage.getByLabel("Team", { exact: true }).fill("Two developers");
      await noJsPage.getByLabel("Game title", { exact: true }).fill("NoJS Quest");
      await noJsPage.getByLabel("One-sentence hook", { exact: true }).fill("A quest tested without JS.");
      await noJsPage.getByLabel("Target audience", { exact: true }).fill("Players");
      await noJsPage.getByLabel("Roblox", { exact: true }).check();
      await noJsPage.getByLabel("Pitch deck (upload)", { exact: true }).setInputFiles(deck);
      await noJsPage.getByLabel("Gameplay video link", { exact: true }).fill("https://www.youtube.com/watch?v=test");
      await noJsPage.getByLabel("Private playable build link", { exact: true }).fill("https://example.com/build");
      await noJsPage.getByLabel("Roadmap, budget and funding request", { exact: true }).fill("Six months.");
      await noJsPage.getByLabel("Playtesting and QA", { exact: true }).check();
      await noJsPage.getByLabel(/We own, or have the rights to/).check();
      await noJsPage.getByLabel(/I agree to the/).check();
      await Promise.all([noJsPage.waitForURL(/\/enquiry\/(sent|error)/), noJsPage.getByRole("button", { name: "Send Pitch" }).click()]);

      expect(requests.some((r) => r.method === "POST" && new URL(r.url).pathname === "/api/enquiry")).toBe(true);
      expect(
        requests.filter((r) => r.method === "GET" && new URL(r.url).pathname === "/publishing/pitch" && new URL(r.url).search !== ""),
      ).toEqual([]);
      expect(apiStatuses).toContain(303);
      expect(noJsPage.url()).toContain("/enquiry/sent?form=pitch");
      expect(noJsPage.url()).not.toContain("NoJS");
      expect(noJsPage.url()).not.toContain("pitch@example.com");
      await expect(noJsPage.getByRole("heading", { name: "Received." })).toBeVisible();
    },
  );

  await noJsContext.close();
  await browser.close();
  console.log(`\n${results.length} checks passed.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
