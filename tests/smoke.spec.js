import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const baseURL = process.env.TEST_BASE_URL || "http://127.0.0.1:4321/";
const reviewAppOrigin = (process.env.REVIEW_APP_ORIGIN || "").trim().replace(/\/+$/, "");
const distDirectory = path.resolve("dist");

function findHtmlRoutes(directory = distDirectory, prefix = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return findHtmlRoutes(fullPath, relativePath);
    if (!entry.isFile() || !entry.name.endsWith(".html")) return [];
    if (relativePath === "blog/index/index.html") return [];
    if (entry.name === "index.html") return [prefix ? `${prefix}/` : ""];
    return [relativePath];
  });
}

const pages = findHtmlRoutes();

test("pages, internal links and assets work", async ({ page, request }, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const checked = new Set();
  for (const route of pages) {
    const response = await page.goto(new URL(route, baseURL).href);
    expect(response.status(), route).toBe(200);
    await expect(page.locator("main h1"), route).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), route).toBe(false);
    await page.locator("img").evaluateAll((images) => images.forEach((image) => { image.loading = "eager"; }));
    await page.locator("img").evaluateAll((images) => Promise.all(images.map((image) => image.decode().catch(() => undefined))));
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
    if (["", "contact/", "blog/"].includes(route)) {
      const directory = path.join("playwright-artifacts", "smoke");
      fs.mkdirSync(directory, { recursive: true });
      await page.screenshot({ path: path.join(directory, `${route.replace(/[^a-z]/g, "") || "home"}-${testInfo.project.name}.png`), fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});

test("legacy HTML URLs retain their clean canonical destinations", async ({ page }) => {
  const aliases = {
    "about.html": "about/",
    "services.html": "services/",
    "web-design.html": "services/web-design/",
    "hosting.html": "services/managed-hosting/",
    "blog/website-speed-wins-that-actually-matter.html": "blog/website-speed-wins-that-actually-matter/",
  };
  for (const [legacy, canonical] of Object.entries(aliases)) {
    await page.goto(new URL(legacy, baseURL).href);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.gothamwebdev.com/${canonical}`);
  }
});

test("content images retain their full proportions on mobile", async ({ page }, testInfo) => {
  const viewports = testInfo.project.name === "mobile"
    ? [{ width: 320, height: 844 }, { width: 390, height: 844 }, { width: 700, height: 1024 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }]
    : [testInfo.project.use.viewport];
  const selector = ".hero-image-frame img, .performance-visual > img, .areas-copy > img, .marketing-hero-visual img, .image-panel img, .portfolio-card > img";

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const route of ["", "services/web-design/", "industries/contractors/", "portfolio/", "portfolio/abco-guys/"]) {
      await page.goto(new URL(route, baseURL).href);
      const images = page.locator(selector);
      expect(await images.count(), route).toBeGreaterThan(0);
      await images.evaluateAll((elements) => elements.forEach((image) => { image.loading = "eager"; }));
      const sizes = await images.evaluateAll(async (elements) => {
        await Promise.all(elements.map((image) => image.decode()));
        return elements.map((image) => {
          const style = getComputedStyle(image);
          return {
            src: image.src,
            width: image.clientWidth,
            height: image.clientHeight,
            naturalWidth: image.naturalWidth,
            naturalHeight: image.naturalHeight,
            objectFit: style.objectFit,
          };
        });
      });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), route).toBeLessThanOrEqual(viewport.width);
      for (const image of sizes) {
        const context = `${route} ${viewport.width}px ${image.src}`;
        if (viewport.width <= 700) {
          expect(image.objectFit, context).toBe("contain");
          expect(Math.abs(image.height - image.width * image.naturalHeight / image.naturalWidth), context).toBeLessThan(2);
        } else {
          expect(image.objectFit, context).toBe("cover");
        }
      }
      if (route === "") {
        const directory = path.join("playwright-artifacts", "smoke");
        fs.mkdirSync(directory, { recursive: true });
        await page.screenshot({ path: path.join(directory, `home-image-sizing-${viewport.width}x${viewport.height}.png`), fullPage: true });
      }
    }
  }
});

test("sitemap uses canonical domain paths and the web manifest honors the deployment base", async ({ request }) => {
  const manifest = await (await request.get(new URL("site.webmanifest", baseURL).href)).json();
  expect(manifest.start_url).toBe(new URL(baseURL).pathname);
  const sitemap = await (await request.get(new URL("sitemap.xml", baseURL).href)).text();
  expect(sitemap).toContain("https://www.gothamwebdev.com/blog/");
  for (const route of ["services/web-design/", "industries/contractors/", "areas-we-serve/brooklyn/", "portfolio/abco-guys/", "pricing/", "tools/website-audit/"]) {
    expect(sitemap).toContain(`https://www.gothamwebdev.com/${route}`);
  }
  expect(sitemap).not.toContain("https://www.gothamwebdev.com/gothamwebdev/");
  expect(sitemap).not.toContain("404.html");
});

test("clean URLs and mobile navigation work", async ({ page, request }, testInfo) => {
  const cleanRoutes = ["services/", "services/web-design/", "industries/", "industries/contractors/", "areas-we-serve/", "areas-we-serve/brooklyn/", "portfolio/", "portfolio/abco-guys/", "pricing/", "about/", "faq/", "contact/", "get-a-quote/", "tools/website-audit/", "privacy-policy/", "terms-of-use/", "disclaimer/"];
  for (const route of cleanRoutes) {
    expect((await request.get(new URL(route, baseURL).href)).status(), route).toBe(200);
  }
  await page.goto(baseURL);
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open site menu" }).click();
    await page.getByRole("button", { name: "Services" }).click();
    await expect(page.locator("#menu-services").getByRole("link", { name: "Website Design", exact: true })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("#menu-services")).not.toBeVisible();
    await expect(page.locator(".site-nav.is-open").getByRole("link", { name: "Get a Quote" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".site-nav")).not.toBeVisible();
  } else {
    const trigger = page.getByRole("button", { name: "Services" });
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(page.locator("#menu-services").getByRole("link", { name: "All Services" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(page.locator("header").getByRole("link", { name: "Get a Quote" })).toBeVisible();
  }
});

test("paired buttons align and retain spacing when they wrap", async ({ page }, testInfo) => {
  for (const route of ["", "services/web-design/", "404.html"]) {
    await page.goto(new URL(route, baseURL).href);
    await page.evaluate(() => document.fonts.ready);
    const rows = await page.locator(".button-row").evaluateAll((elements) => elements.map((element) => ({
      right: element.getBoundingClientRect().right,
      buttons: Array.from(element.querySelectorAll(".btn, .btn-outline")).map((button) => {
        const { top, bottom, left, right } = button.getBoundingClientRect();
        return { top, bottom, left, right };
      }),
    })));
    expect(rows.length, route).toBeGreaterThan(0);
    for (const row of rows) {
      expect(row.buttons, route).toHaveLength(2);
      const [first, second] = row.buttons;
      expect(Math.max(first.right, second.right), route).toBeLessThanOrEqual(row.right + 1);
      if (testInfo.project.name === "desktop" || Math.abs(first.top - second.top) < 1) {
        expect(Math.abs(first.top - second.top), route).toBeLessThan(1);
        expect(Math.abs(first.bottom - second.bottom), route).toBeLessThan(1);
        expect(second.left - first.right, route).toBeGreaterThanOrEqual(12);
      } else {
        expect(second.top - first.bottom, route).toBeGreaterThanOrEqual(12);
      }
    }
  }
});

test("linked cards are clickable across their full surface", async ({ page }) => {
  const cases = [
    { route: "", selector: ".solution-card", target: "services/web-design/" },
    { route: "", selector: ".home-service-grid .service-card", target: "services/web-design/" },
    { route: "", selector: ".portfolio-card", target: "portfolio/abco-guys/" },
    { route: "", selector: ".pricing-card", target: "get-a-quote/" },
    { route: "", selector: ".pricing-recurring", target: "pricing/" },
    { route: "", selector: ".industry-card", target: "industries/contractors/" },
    { route: "services/", selector: ".service-card", target: "services/web-design/" },
    { route: "industries/", selector: ".industry-card", target: "industries/contractors/" },
    { route: "areas-we-serve/brooklyn/", selector: ".service-card", target: "services/web-design/" },
    { route: "portfolio/", selector: ".portfolio-card", target: "portfolio/abco-guys/" },
    { route: "portfolio/abco-guys/", selector: ".portfolio-card", target: "portfolio/arden-law/" },
    { route: "pricing/", selector: ".pricing-card", target: "get-a-quote/" },
    { route: "blog/", selector: ".cards-grid > .card", target: "blog/how-to-structure-service-pages-for-local-seo/" },
  ];

  for (const { route, selector, target } of cases) {
    await page.goto(new URL(route, baseURL).href);
    const cards = page.locator(selector);
    expect(await cards.count(), `${route} ${selector}`).toBeGreaterThan(0);
    const invalidCards = await cards.evaluateAll((elements) => elements
      .filter((element) => element.tagName !== "A" || !element.getAttribute("href") || element.querySelector("a, button, input, select, textarea"))
      .map((element) => element.outerHTML.slice(0, 200)));
    expect(invalidCards, `${route} ${selector}`).toEqual([]);
    await expect(cards.first()).toHaveAttribute("href", new URL(target, baseURL).pathname);
    await cards.first().click({ position: { x: 8, y: 8 } });
    await expect(page).toHaveURL(new URL(target, baseURL).href);
  }

  await page.goto(baseURL);
  const card = page.locator(".solution-card").first();
  await card.focus();
  await expect(card).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new URL("services/web-design/", baseURL).href);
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