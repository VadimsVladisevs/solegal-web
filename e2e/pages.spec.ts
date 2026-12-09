import { type Page, expect, test } from "@playwright/test";

const locales = ["en", "lv", "ru"];

for (const locale of locales) {
  test(`/${locale}/ shows every section`, async ({ page }) => {
    await page.goto(`./${locale}/`);
    for (const id of ["top", "services", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator("#services article")).toHaveCount(6);
    await expect(page.locator("#contact a[href^='mailto:']")).toHaveCount(2);
    await expect(page.locator("#contact a[href^='tel:']")).toHaveCount(2);
  });

  for (const path of ["privacy", "cookies"]) {
    test(`/${locale}/${path}/ is a prerendered page, kept out of search`, async ({
      page,
    }) => {
      const response = await page.goto(`./${locale}/${path}/`);
      expect(response?.ok()).toBe(true);
      expect(await response?.text()).toContain(`<html lang="${locale}">`);
      const title = await page.locator("h1").textContent();
      await expect(page).toHaveTitle(`${title} · SO Legal`);
      await expect(page.locator("head meta[name='robots']")).toHaveAttribute(
        "content",
        "noindex",
      );
      await expect(page.locator("head link[rel='canonical']")).toHaveCount(0);
      await page.locator("header a[href$='#top']").click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/#top$`));
    });
  }
}

// The page's own 404 response is logged as a console error; ignore only that.
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    if (msg.text().includes("status of 404")) return;
    errors.push(msg.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test.describe("404 page", () => {
  for (const [path, lang, title] of [
    ["en/missing", "en", "Page not found"],
    ["lv/missing/", "lv", "Lapa nav atrasta"],
    ["ru/a/b/", "ru", "Страница не найдена"],
    // Demo-only URLs that must not exist here.
    ["en/b/", "en", "Page not found"],
    ["en/d/", "en", "Page not found"],
  ] as const) {
    test(`/${path} answers 404 in ${lang}`, async ({ page }) => {
      const errors = trackErrors(page);
      const response = await page.goto(`./${path}`);
      expect(response?.status()).toBe(404);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await page.waitForLoadState("networkidle");
      expect(errors).toEqual([]);
    });
  }

  test("an unknown first segment falls back to English", async ({ page }) => {
    const response = await page.goto("./xyz/");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Page not found",
    );
  });

  test("links back to the home page of its locale", async ({ page }) => {
    await page.goto("./lv/missing");
    await page.getByRole("link", { name: "Uz sākumlapu" }).click();
    await expect(page).toHaveURL(/\/lv\/$/);
  });

  test.describe("without JavaScript", () => {
    test.use({ javaScriptEnabled: false });

    test("shows the English page", async ({ page }) => {
      await page.goto("./lv/missing");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "Page not found",
      );
    });
  });
});
