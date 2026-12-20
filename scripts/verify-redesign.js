const puppeteer = require("puppeteer-core");
const path = require("path");
const fs = require("fs");

const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const OUTPUT_DIR = "C:\\Users\\mamid\\.gemini\\antigravity\\brain\\e2bba1eb-56b6-4dcd-9a2f-628deaed8351\\screenshots\\redesign";
const BASE_URL = "http://localhost:3000";

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setCacheEnabled(false);

  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));
  page.on("requestfailed", (req) => {
    failedRequests.push(`${req.url()} (${req.failure()?.errorText})`);
  });

  // 1. Desktop 1440x900
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0", timeout: 25000 });
  await wait(800);

  // Desktop Hero
  await page.screenshot({ path: path.join(OUTPUT_DIR, "01-desktop-hero-en.png") });
  console.log("Captured 01-desktop-hero-en.png");

  // Scroll through whole page instantaneously to trigger whileInView counters & lazy images
  const scrollHeight = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y <= scrollHeight; y += 500) {
    await page.evaluate((pos) => window.scrollTo({ top: pos, behavior: "instant" }), y);
    await wait(220);
  }
  await wait(1400);

  // Verify ALL images loaded while scrolled & cached
  const imgAudit = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll("img"));
    const broken = imgs
      .filter((i) => !i.complete || i.naturalWidth === 0)
      .map((i) => i.getAttribute("src"));
    const overflow = document.documentElement.scrollWidth > window.innerWidth + 1;
    return { total: imgs.length, broken, overflow, scrollW: document.documentElement.scrollWidth, winW: window.innerWidth };
  });
  console.log("Desktop audit:", JSON.stringify(imgAudit));

  // Capture key sections with instant scroll
  const sections = [
    { sel: "#metrics-heading", name: "02-metrics-strip.png", offset: -120 },
    { sel: "#about", name: "03-about-section.png", offset: -60 },
    { sel: "#skills", name: "04-skills-section.png", offset: -60 },
    { sel: "#project-enterprisedatahub", name: "05-featured-edh.png", offset: -90 },
    { sel: "#more-projects", name: "08-additional-projects.png", offset: -80 },
    { sel: "#education", name: "09-education-certs.png", offset: -80 },
    { sel: "#cv", name: "10-cv-download.png", offset: -80 },
    { sel: "#contact", name: "11-contact-footer.png", offset: -60 },
  ];

  for (const s of sections) {
    await page.evaluate(({ sel, offset }) => {
      const el = document.querySelector(sel);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
      }
    }, s);
    await wait(550);
    await page.screenshot({ path: path.join(OUTPUT_DIR, s.name) });
    console.log(`Captured ${s.name}`);
  }

  // Test interactive Architecture node click on EnterpriseDataHub
  const archResult = await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("#project-enterprisedatahub button"));
    const dbtBtn = btns.find((b) => b.textContent?.includes("dbt Silver"));
    if (dbtBtn) {
      dbtBtn.click();
      return dbtBtn.textContent.trim();
    }
    return null;
  });
  await wait(250);
  console.log("Architecture node clicked:", archResult);

  // Test Filter Pill ("Applied AI")
  const filterCount = await page.evaluate(() => {
    const group = document.querySelector("#more-projects [role='group']");
    const btn = Array.from(group?.querySelectorAll("button") || []).find((b) =>
      b.textContent?.includes("Applied AI")
    );
    btn?.click();
    return btn ? btn.textContent.trim() : null;
  });
  await wait(400);
  const visibleAfterFilter = await page.evaluate(() =>
    document.querySelectorAll("#more-projects article").length
  );
  console.log(`Filter '${filterCount}' -> ${visibleAfterFilter} matching project cards`);

  // Reset filter to All Projects
  await page.evaluate(() => {
    const group = document.querySelector("#more-projects [role='group']");
    const btn = Array.from(group?.querySelectorAll("button") || []).find((b) =>
      b.textContent?.includes("All Projects")
    );
    btn?.click();
  });

  // Back to top and re-capture polished Hero EN & DE
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await wait(400);
  await page.screenshot({ path: path.join(OUTPUT_DIR, "01-desktop-hero-en.png") });
  console.log("Captured polished 01-desktop-hero-en.png");

  // Test English -> German switch & persistence across reload
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("header button"));
    const deBtn = btns.find((b) => b.textContent?.trim() === "DE");
    deBtn?.click();
  });
  await wait(500);
  const langAfterClick = await page.evaluate(() => ({
    htmlLang: document.documentElement.lang,
    h1Text: document.querySelector("h1")?.textContent?.trim(),
  }));
  console.log("German switch:", JSON.stringify(langAfterClick));
  await page.screenshot({ path: path.join(OUTPUT_DIR, "13-desktop-hero-de.png") });
  console.log("Captured polished 13-desktop-hero-de.png");

  // Reload to verify persistence
  await page.reload({ waitUntil: "networkidle0" });
  await wait(500);
  const langAfterReload = await page.evaluate(() => document.documentElement.lang);
  console.log("Language persisted after reload:", langAfterReload);

  // Switch back to EN
  await page.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("header button"));
    const enBtn = btns.find((b) => b.textContent?.trim() === "EN");
    enBtn?.click();
  });
  await wait(400);

  // Verify Copy Email button exists and email is updated
  const emailCheck = await page.evaluate(() => {
    const text = document.body.innerText;
    return {
      hasNewEmail: text.includes("mamidalaadarsh868@gmail.com"),
      hasOldEmail: text.includes("mamidalaadarsh99@gmail.com"),
      hasBird: /\bbird\b/i.test(text),
    };
  });
  console.log("Content checks:", JSON.stringify(emailCheck));

  // 2. Mobile 390x844
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await wait(600);
  const mobileOverflow = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    scrollW: document.documentElement.scrollWidth,
    winW: window.innerWidth,
  }));
  console.log("Mobile audit:", JSON.stringify(mobileOverflow));
  await page.screenshot({ path: path.join(OUTPUT_DIR, "14-mobile-hero.png") });
  console.log("Captured 14-mobile-hero.png");

  // Open mobile menu
  await page.evaluate(() => {
    const btn = document.querySelector("header button[aria-controls='mobile-menu']");
    btn?.click();
  });
  await wait(300);
  await page.screenshot({ path: path.join(OUTPUT_DIR, "15-mobile-menu.png") });
  console.log("Captured 15-mobile-menu.png");

  await browser.close();

  console.log("\n=== FINAL VERIFICATION REPORT ===");
  console.log("Console errors:", consoleErrors.length, consoleErrors);
  console.log("Page errors:", pageErrors.length, pageErrors);
  console.log("Failed requests:", failedRequests.length, failedRequests);

  if (consoleErrors.length > 0 || pageErrors.length > 0 || imgAudit.broken.length > 0 || emailCheck.hasOldEmail) {
    process.exitCode = 1;
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
