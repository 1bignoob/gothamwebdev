import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const pages = ["", "about.html", "contact.html", "disclaimer.html", "faq.html", "hosting.html", "maintenance.html", "portfolio.html", "privacy-policy.html", "seo.html", "services.html", "terms-of-use.html", "web-design.html", "web-development.html", "blog/", "blog/how-to-structure-service-pages-for-local-seo.html", "blog/website-speed-wins-that-actually-matter.html", "404.html"];
const baseURL = process.env.TEST_BASE_URL || "http://127.0.0.1:4321/";
const reviewAppOrigin = (process.env.REVIEW_APP_ORIGIN || "").trim().replace(/\/+$/, "");

test("pages, internal links and assets work", async ({ page, request }, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const checked = new Set();
  for (const route of pages) {
    const response = await page.goto(new URL(route, baseURL).href);
    expect(response.status(), route).toBe(200);
    await expect(page.locator("main h1"), route).toHaveCount(1);
    const targets = await page.locator("a[href], img[src], link[rel=stylesheet], script[src]").evaluateAll((nodes) => nodes.map((node) => node.href || node.src));
    for (const target of targets) {
      const parsed = new URL(target);
      if (parsed.origin !== new URL(baseURL).origin || checked.has(target)) continue;
      checked.add(target);
      expect(parsed.pathname.startsWith(new URL(baseURL).pathname), target).toBe(true);
      expect((await request.get(target)).status(), target).toBe(200);
    }
    const brokenImages = await page.locator("img").evaluateAll((images) => images.filter((image) => !image.complete || image.naturalWidth === 0).map((image) => image.src));
    expect(brokenImages, route).toEqual([]);
    if (["", "contact.html", "blog/"].includes(route)) {
      const directory = path.join("playwright-artifacts", "smoke");
      fs.mkdirSync(directory, { recursive: true });
      await page.screenshot({ path: path.join(directory, `${route.replace(/[^a-z]/g, "") || "home"}-${testInfo.project.name}.png`), fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});

test("sitemap and web manifest honor the deployment base", async ({ request }) => {
  const manifest = await (await request.get(new URL("site.webmanifest", baseURL).href)).json();
  expect(manifest.start_url).toBe(new URL(baseURL).pathname);
  const sitemap = await (await request.get(new URL("sitemap.xml", baseURL).href)).text();
  expect(sitemap).toContain(`https://www.gothamwebdev.com${new URL(baseURL).pathname}blog/`);
  expect(sitemap).not.toContain("404.html");
});

test("clean URLs and mobile navigation work", async ({ page, request }, testInfo) => {
  for (const route of pages.filter((route) => route.endsWith(".html") && !route.includes("/") && route !== "404.html")) {
    expect((await request.get(new URL(route.replace(/\.html$/, "/"), baseURL).href)).status(), route).toBe(200);
  }
  await page.goto(baseURL);
  const toggle = page.getByRole("button", { name: "Open site menu" });
  if (testInfo.project.name === "mobile") {
    await toggle.click();
    await expect(page.locator(".site-nav.is-open").getByRole("link", { name: "Get a Quote" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".site-nav")).not.toBeVisible();
  } else {
    await expect(page.locator("header").getByRole("link", { name: "Get a Quote" })).toBeVisible();
  }
});

test("review section is shown only when the service is configured", async ({ page }) => {
  await page.goto(baseURL);
  await expect(page.locator(".review-lab")).toHaveCount(reviewAppOrigin ? 1 : 0);
});

test("review form validates and submits to the configured service", async ({ page }) => {
  test.skip(!reviewAppOrigin, "Review service is not configured.");
  await page.goto(baseURL);
  const form = page.locator("[data-review-form]");
  await expect(form).toHaveAttribute("data-review-app-origin", reviewAppOrigin);
  await form.getByRole("button", { name: "Request Review" }).click();
  await expect(form.locator("[data-error-for=websiteUrl]")).toBeVisible();
  await form.getByLabel("Website URL").fill("https://example.com");
  await form.getByLabel("Email address").fill("person@example.com");
  await page.route(new URL("/api/review", reviewAppOrigin).href, async (route) => {
    expect(route.request().postDataJSON()).toMatchObject({ websiteUrl: "https://example.com", email: "person@example.com" });
    await route.fulfill({ json: { ok: true }, headers: { "Access-Control-Allow-Origin": "*" } });
  });
  await form.getByRole("button", { name: "Request Review" }).click();
  await expect(form.locator("[data-review-status]")).toContainText("Review request received");
});

test("layout matches the original site", async ({ browser, page }, testInfo) => {
  const referenceURL = process.env.REFERENCE_URL;
  test.skip(!referenceURL, "Reference server is not running.");
  const reference = await browser.newPage({ viewport: testInfo.project.use.viewport });
  for (const route of ["", "about.html", "contact.html", "services.html", "blog/", "blog/website-speed-wins-that-actually-matter.html"]) {
    await reference.goto(new URL(route, referenceURL).href);
    await page.goto(new URL(route, baseURL).href);
    await reference.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.title(), route).toBe(await reference.title());
    expect(await page.locator("main h1").innerText(), route).toBe(await reference.locator("main h1").innerText());
    for (const selector of [".site-header", ".breadcrumb-bar", "main > section:first-child", "main h1"]) {
      const actual = await page.locator(selector).boundingBox();
      const expected = await reference.locator(selector).boundingBox();
      for (const dimension of ["x", "y", "width", "height"]) {
        expect(Math.abs(actual[dimension] - expected[dimension]), `${route} ${selector} ${dimension}`).toBeLessThan(2);
      }
    }
  }
  await reference.close();
});