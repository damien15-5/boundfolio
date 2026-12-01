import { chromium } from "../web/node_modules/playwright/index.mjs";
const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});
page.on("pageerror", (e) => console.log("PAGE ERROR", e.message));
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONSOLE", m.text());
});
await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle" });
await page.screenshot({ path: "demo/home.png", fullPage: true });
await page.getByText("Enable demo location").click();
await page.getByText("Build your mandate").click();
await page.screenshot({ path: "demo/mandate.png", fullPage: true });
const slider = page.locator("input[type=range]").first();
await slider.fill("20");
await page.getByText("Build my proposal").click();
await page.getByText("Constraint refused").waitFor();
await page.screenshot({ path: "demo/refused-constraint.png", fullPage: true });
await page.getByText("Adjust preferences").click();
await slider.fill("45");
await page.getByText("Build my proposal").click();
await page
  .getByText("Unavailable: Helios Semiconductors (synthetic)")
  .waitFor();
await page.screenshot({
  path: "demo/proposal-unavailable.png",
  fullPage: true,
});
await page.getByRole("checkbox").check();
await page.getByText("Approve on-chain").click();
await page.getByText("Mandate approval confirmed").waitFor({ timeout: 15000 });
await page.screenshot({ path: "demo/approval.png", fullPage: true });
await page.getByText("Continue to vault").click();
await page.getByText("Deposit demo basket").click();
await page
  .getByText("Initial basket deposited confirmed")
  .waitFor({ timeout: 15000 });
await page.screenshot({ path: "demo/vault-holdings.png", fullPage: true });
await page.getByText("Rebalance within rules").click();
await page
  .getByText("Within-bounds rebalance confirmed")
  .waitFor({ timeout: 15000 });
await page.screenshot({ path: "demo/rebalance.png", fullPage: true });
await page.getByText("Try overweight rebalance").click();
await page
  .getByText("Max-weight breach rejected on-chain", { exact: false })
  .waitFor({ timeout: 15000 });
await page.screenshot({ path: "demo/overweight-rejected.png", fullPage: true });
await page.locator(".toast button").click();
await page.getByText("Update mock multiplier to 1.10×").click();
await page
  .getByText("Mock multiplier updated on local Anvil", { exact: false })
  .waitFor({ timeout: 15000 });
await page.screenshot({ path: "demo/multiplier-update.png", fullPage: true });
await page.locator(".toast button").click();
await page.getByText("Simulate US block").click();
await page.getByText("Research proposal").click();
await page.getByRole("checkbox").check();
if (await page.getByRole("button", { name: "Update mandate" }).isEnabled())
  throw Error("US transaction button was enabled");
await page.screenshot({ path: "demo/us-blocked.png", fullPage: true });
console.log(
  "Browser flow passed: refusal, approval, deposit, rebalance, rejected overweight, US block.",
);
await browser.close();
