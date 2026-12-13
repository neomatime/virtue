import { expect, test } from "@playwright/test";
import { fastNetwork, signIn } from "./helpers";

test.beforeEach(async ({ page }) => {
  await fastNetwork(page);
});

test("redirects to sign-in without a demo session", async ({ page }) => {
  await page.goto("/overview");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("workspace for learning, knowledge and performance");
});

test("every module is reachable from the floating sidebar and tabs", async ({ page }) => {
  await signIn(page);
  const nav = page.getByRole("navigation", { name: "Primary" });
  for (const [label, heading] of [
    ["Learning", "Learning"],
    ["Performance", "Performance"],
    ["Generate", "Generate"],
    ["Settings", "Settings"],
    ["Overview", "John"],
  ] as const) {
    await nav.getByRole("link", { name: new RegExp(`^${label}`) }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
  }
  await page.goto("/performance");
  for (const tab of ["Learning and Performance", "Compliance Performance", "Individual Development", "Reports"]) {
    await page.getByRole("navigation", { name: "Performance sections" }).getByRole("link", { name: tab }).click();
    await expect(page.getByRole("link", { name: tab })).toHaveAttribute("aria-current", "page");
  }
});

test("Documents and Compliance live in the intranet, not the Workspace sidebar", async ({ page }) => {
  await signIn(page);
  const sidebar = page.getByRole("navigation", { name: "Primary" });
  await expect(sidebar.getByRole("link", { name: /^(Documents|Compliance)/ })).toHaveCount(0);
  await page.goto("/explore");
  const intranet = page.getByRole("navigation", { name: "Explore", exact: true });
  for (const area of ["Documents", "Compliance"]) {
    await intranet.getByRole("button", { name: "Records" }).click();
    await page.getByRole("menuitem", { name: area }).click();
    await expect(page.getByRole("heading", { level: 1 })).toContainText(area);
    await intranet.getByRole("button", { name: "Records" }).click();
    await expect(page.getByRole("menuitem", { name: area })).toHaveAttribute("aria-current", "page");
    await page.keyboard.press("Escape");
  }
});

test("old Documents and Compliance addresses redirect to the intranet", async ({ page }) => {
  await signIn(page);
  await page.goto("/documents?layout=list");
  await expect(page).toHaveURL(/\/explore\/documents\?layout=list$/);
  await page.goto("/compliance/policies");
  await expect(page).toHaveURL(/\/explore\/compliance\/policies$/);
});

test("Documents and Compliance are never public", async ({ page }) => {
  for (const path of ["/explore/documents", "/explore/compliance/policies"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/$/);
  }
  await page.goto("/explore");
  const intranet = page.getByRole("navigation", { name: "Explore", exact: true });
  await expect(intranet.getByRole("button", { name: "About" })).toBeVisible();
  await expect(intranet.getByRole("button", { name: "Records" })).toHaveCount(0);
});

test("global search finds a policy and opens it", async ({ page }) => {
  await signIn(page);
  await page.getByRole("combobox", { name: /Search documents/ }).first().fill("acceptable use");
  await page.getByRole("option", { name: /POL-003/ }).click();
  await expect(page).toHaveURL(/\/compliance\/policies\?policy=/);
  await expect(page.getByRole("dialog")).toContainText("Acceptable Use Policy");
});

test("theme toggle switches to dark mode and persists", async ({ page }) => {
  await signIn(page);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
