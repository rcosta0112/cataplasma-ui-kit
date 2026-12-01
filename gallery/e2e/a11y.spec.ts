import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/button",
  "/icon",
  "/icon-button",
  "/avatar",
  "/link",
  "/nav-link",
  "/nav-group",
  "/nav",
  "/mobile-nav",
  "/intro",
  "/profile",
  "/random-tagline",
  "/meta-item",
  "/project-media",
  "/project-card",
  "/lightbox",
  "/scroll-top",
  "/layout-primitives",
];

for (const route of routes) {
  test(`no WCAG 2.2 AA violations: ${route}`, async ({ page }) => {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(violations.map((v) => `${v.id} ×${v.nodes.length}: ${v.help}`)).toEqual([]);
  });
}
