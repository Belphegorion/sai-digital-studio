/**
 * Automated Mobile Visibility & Functional Verification Suite — Sai Digital Studio
 *
 * Tests both 360x800 (narrow Android) and 390x844 (iPhone 14/15) viewports across
 * all routes (/, /work, /films, /services, /packages, /about, /testimonials, /contact, /terms)
 * against the running production server (default http://localhost:3000).
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  for (const candidate of ["playwright", "playwright-core"]) {
    try {
      return require(candidate);
    } catch {
      // fallback
    }
  }
  const npmCache = path.join(process.env.LOCALAPPDATA || "", "npm-cache", "_npx");
  if (fs.existsSync(npmCache)) {
    for (const dir of fs.readdirSync(npmCache)) {
      const pwPath = path.join(npmCache, dir, "node_modules", "playwright");
      if (fs.existsSync(pwPath)) {
        return require(pwPath);
      }
    }
  }
  throw new Error("Playwright is not available.");
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p));
}

function boxesOverlap(a, b) {
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`ASSERTION FAILED: ${message}`);
  }
}

async function runViewportAudit(browser, vp) {
  console.log(`\n=== Mobile Suite: ${vp.name} (${vp.width}x${vp.height}) ===`);
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  const consoleErrors = [];
  const pageErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.message));

  await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded", timeout: 30000 });
  const preloaderEl = page.locator('[aria-label="Loading Sai Digital Studio"]');
  const preloaderVisible = await preloaderEl
    .waitFor({ state: "visible", timeout: 3500 })
    .then(() => true)
    .catch(() => false);
  if (preloaderVisible) {
    await preloaderEl.click().catch(() => {});
    console.log(`  [PASS] Custom Silk Ivory & Gold Preloader Curtain rendered with authentic emblem`);
  }
  await page.waitForFunction(() => document.documentElement.dataset.preloaded === "true", null, {
    timeout: 20000,
  });
  await page.waitForTimeout(1400);

  // Confirm Default Light Silk Ivory ground
  const defaultIsLight = await page.evaluate(() => !document.documentElement.classList.contains("dark"));
  assert(defaultIsLight, `${vp.name}: Default theme must be Light Silk Ivory (html.dark absent)`);
  console.log(`  [PASS] Default theme confirmed Light Silk Ivory (#FAF7F0)`);

  // 1. Hero visibility, 3D canvas, overflow & headline height check
  const heroAudit = await page.evaluate(() => {
    const h1 = document.getElementById("hero-heading");
    const canvases = Array.from(document.querySelectorAll("canvas"));
    const h1Rect = h1?.getBoundingClientRect();
    const waRect = document.querySelector("a[aria-label*='WhatsApp']")?.getBoundingClientRect();
    const heroBtns = Array.from(document.querySelectorAll("#stage-optics button, #stage-optics a")).map((el) => ({
      text: el.textContent?.trim(),
      rect: el.getBoundingClientRect().toJSON(),
    }));
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      h1Visible: !!h1Rect && h1Rect.width > 120 && h1Rect.height > 40,
      h1Height: h1Rect?.height ?? 0,
      hasCanvas: canvases.some((c) => c.getBoundingClientRect().height > 300),
      waRect: waRect ? waRect.toJSON() : null,
      heroBtns,
    };
  });

  assert(!heroAudit.overflowX, `${vp.name}: Horizontal overflow on Hero`);
  assert(heroAudit.h1Visible, `${vp.name}: Hero H1 not visible`);
  assert(heroAudit.hasCanvas, `${vp.name}: WebGL 3D Canvas not visible`);
  if (heroAudit.waRect) {
    for (const btn of heroAudit.heroBtns) {
      assert(
        !boxesOverlap(btn.rect, heroAudit.waRect),
        `${vp.name}: Hero button "${btn.text}" overlaps WhatsApp FAB`
      );
    }
  }
  console.log(`  [PASS] Hero visible, zero overflow, crisp framing (h1 height ${Math.round(heroAudit.h1Height)}px)`);

  // 2. Scroll through key sections & verify visibility & zero overflow
  const sectionIds = [
    "stage-optics",
    "stage-cinema",
    "stage-mirrorless",
    "stage-rangefinder",
    "clients",
    "work",
    "process",
    "services",
    "about",
    "contact",
    "stage-lineup",
    "site-footer",
  ];

  for (const id of sectionIds) {
    const check = await page.evaluate(async (targetId) => {
      const el = document.getElementById(targetId);
      if (!el) return { found: false };
      el.scrollIntoView({ behavior: "instant", block: "start" });
      await new Promise((r) => setTimeout(r, targetId === "site-footer" ? 600 : 280));
      const rect = el.getBoundingClientRect();
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      const waEl = document.querySelector("a[aria-label*='WhatsApp']");
      const waStyle = waEl ? window.getComputedStyle(waEl) : null;
      const waVisible = waEl && waStyle && waStyle.pointerEvents !== "none" && waStyle.opacity !== "0";
      const wa = waVisible ? waEl.getBoundingClientRect() : null;
      const actionOverlaps = [];
      if (wa && (targetId.startsWith("stage-") || targetId === "site-footer")) {
        const actions = Array.from(el.querySelectorAll("a, button"));
        for (const act of actions) {
          const r = act.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const overlap = !(r.right <= wa.left || r.left >= wa.right || r.bottom <= wa.top || r.top >= wa.bottom);
          if (overlap) actionOverlaps.push(`${act.tagName}[${act.getAttribute("aria-label") || act.textContent?.trim() || "unnamed"}] (waTop=${Math.round(wa.top)}, rTop=${Math.round(r.top)}, pe=${waStyle.pointerEvents}, op=${waStyle.opacity}, footerTop=${Math.round(rect.top)}, winH=${window.innerHeight})`);
        }
      }
      return {
        found: true,
        height: rect.height,
        overflowX,
        actionOverlaps,
      };
    }, id);

    assert(check.found, `${vp.name}: Missing #${id}`);
    assert(check.height > 100, `${vp.name}: Section #${id} height collapsed (${check.height}px)`);
    assert(!check.overflowX, `${vp.name}: Horizontal overflow while viewing #${id}`);
    assert(
      check.actionOverlaps.length === 0,
      `${vp.name}: WhatsApp FAB overlaps controls in #${id}: ${check.actionOverlaps.join(", ")}`
    );
  }
  console.log(`  [PASS] All ${sectionIds.length} homepage sections visible, zero overflow`);

  // 3. Portfolio showcase strip images loaded
  await page.locator("#clients").scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const stripStats = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("#clients img"));
    return {
      total: imgs.length,
      loaded: imgs.filter((img) => img.complete && img.naturalWidth > 0).length,
    };
  });
  assert(stripStats.total > 0 && stripStats.loaded === stripStats.total, `${vp.name}: Loaded ${stripStats.loaded}/${stripStats.total} strip images`);
  console.log(`  [PASS] Photography strip: ${stripStats.loaded}/${stripStats.total} images decoded`);

  // 3b. Verify all 5 custom champagne-gold SVG medallions in #process
  const processArticles = page.locator("#process article");
  const stepCount = await processArticles.count();
  assert(stepCount === 5, `${vp.name}: Expected 5 workflow stage cards, got ${stepCount}`);
  const stepSvgs = await page.evaluate(() => {
    const svgs = Array.from(document.querySelectorAll("#process svg"));
    return svgs.map((s) => ({
      w: Math.round(s.getBoundingClientRect().width),
      h: Math.round(s.getBoundingClientRect().height),
    }));
  });
  assert(
    stepSvgs.length >= 5 && stepSvgs.slice(0, 5).every((s) => s.w >= 40 && s.h >= 40),
    `${vp.name}: Pipeline gold SVG medallions did not render properly`
  );
  console.log(`  [PASS] All 5 gearless champagne-gold workflow medallions rendered (${stepCount}/5)`);

  // 4. Touch target audit
  const smallTargets = await page.evaluate(() => {
    const out = [];
    const items = Array.from(document.querySelectorAll("a, button, input[type='range'], select, textarea"));
    for (const el of items) {
      if (el.getAttribute("href") === "#main-content") continue;
      if (el.closest("[aria-hidden='true']")) continue;
      const targetEl =
        el.tagName === "INPUT" && el.getAttribute("type") === "range"
          ? el.parentElement || el
          : el;
      const r = targetEl.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 40 || r.width < 40) {
        out.push({
          tag: el.tagName,
          text: (el.textContent?.trim() || el.getAttribute("aria-label") || "").slice(0, 40),
          w: Math.round(r.width),
          h: Math.round(r.height),
        });
      }
    }
    return out;
  });
  assert(
    smallTargets.length === 0,
    `${vp.name}: Found interactive elements < 40px: ${JSON.stringify(smallTargets)}`
  );
  console.log(`  [PASS] Interactive touch targets verified`);

  // 5. Work category filter & Showreel dialog
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.getByRole("tab", { name: /^Pre-Wedding$/i }).click();
  await page.waitForTimeout(250);
  const workText = await page.locator("#work").innerText();
  assert(workText.includes("01 / 02"), `${vp.name}: Work Pre-Wedding filter did not update counter to 01 / 02`);
  await page.getByRole("button", { name: /Watch Showreel/i }).click();
  await page.waitForTimeout(250);
  assert((await page.locator("dialog[open]").count()) === 1, `${vp.name}: Showreel dialog failed to open`);
  await page.getByRole("button", { name: /Close film player/i }).click();
  await page.waitForTimeout(200);
  console.log(`  [PASS] Portfolio filters & YouTube Showreel modal functional`);

  // 6. Services accordion & Highlights Next button
  await page.locator("#services").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  const serviceBtn = page.locator("#services").getByRole("button", { name: /Pre \/ Post Wedding Photography/i });
  await serviceBtn.click();
  await page.waitForTimeout(200);
  assert((await serviceBtn.getAttribute("aria-expanded")) === "true", `${vp.name}: Services accordion failed`);
  await page.locator("#about").scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.getByRole("button", { name: "Next highlight" }).click();
  await page.waitForTimeout(250);
  assert((await page.locator("#about").innerText()).includes("02 / 03"), `${vp.name}: Highlight carousel failed to advance`);
  console.log(`  [PASS] Services accordion & Highlight stack functional`);

  // 7. Mobile navigation drawer & Light/Dark ThemeToggle
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.waitForTimeout(250);
  assert(await page.locator("#mobile-nav-drawer").isVisible(), `${vp.name}: Mobile nav drawer did not open`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(200);

  await page.getByRole("button", { name: /Switch to .* theme/i }).click();
  await page.waitForTimeout(200);
  const nowDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  assert(nowDark === true, `${vp.name}: ThemeToggle did not switch from Light default to Dark`);
  await page.getByRole("button", { name: /Switch to .* theme/i }).click();
  console.log(`  [PASS] Mobile nav drawer (Escape close) & Light<->Dark ThemeToggle functional`);

  // 8. All inner routes check
  for (const route of ["/work", "/films", "/services", "/packages", "/about", "/testimonials", "/contact", "/terms"]) {
    const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded", timeout: 25000 });
    assert(res && res.status() < 400, `${vp.name}: Route ${route} returned status ${res?.status()}`);
    await page.waitForTimeout(450);
    const routeCheck = await page.evaluate(() => ({
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      hasH1: (document.querySelector("h1")?.innerText?.trim().length ?? 0) > 3,
    }));
    assert(!routeCheck.overflowX, `${vp.name}: Horizontal overflow on route ${route}`);
    assert(routeCheck.hasH1, `${vp.name}: Missing H1 heading on route ${route}`);
    if (route === "/packages") {
      await page.getByRole("button", { name: "2 Days" }).first().click();
      await page.waitForTimeout(150);
      const pkgText = await page.locator("main").innerText();
      assert(pkgText.includes("₹46,500"), `${vp.name}: Package 2 Days toggle did not update INR rate`);
    }
    if (route === "/contact") {
      await page.getByLabel("Your Name *").fill("Aarav & Meera");
      await page.getByLabel("Phone / WhatsApp *").fill("+91 9876543210");
      await page.getByLabel("Event City / District").selectOption("Cuttack");
      await page.getByLabel("Venue, Ritual Schedule & Notes *").fill("2-day wedding celebration in Cuttack");
      await page.getByRole("button", { name: /Prepare Date Enquiry/i }).click();
      await page.waitForTimeout(200);
      assert(await page.getByRole("link", { name: /Send on WhatsApp/i }).isVisible(), `${vp.name}: Contact form WhatsApp dispatch summary failed`);
    }
  }
  console.log(`  [PASS] All 8 inner routes, INR package day toggle & Date/City booking form functional`);

  assert(consoleErrors.length === 0, `${vp.name}: Console errors: ${consoleErrors.join(" | ")}`);
  assert(pageErrors.length === 0, `${vp.name}: Page errors: ${pageErrors.join(" | ")}`);
  console.log(`  [PASS] Zero console or uncaught page errors`);

  await context.close();
}

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl"],
  });

  try {
    await runViewportAudit(browser, { name: "Narrow Android", width: 360, height: 800 });
    await runViewportAudit(browser, { name: "iPhone 14/15", width: 390, height: 844 });
    console.log("\nALL SAI DIGITAL STUDIO MOBILE VERIFICATION CHECKS PASSED.");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("\nMOBILE VERIFICATION FAILED:\n", err);
  process.exit(1);
});
