import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const heroTitleLv = "Skaidrība. Godīgums. Atbildība.";

// The last one is the 404 page.
const pages = [
  "en/",
  "lv/",
  "ru/",
  "lv/privacy/",
  "ru/cookies/",
  "ru/missing/",
];

for (const path of pages) {
  test(`/${path} has no serious or critical axe violations`, async ({
    page,
  }) => {
    await page.goto(`./${path}`);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test("the skip link is the first tab stop and moves focus to main", async ({
  page,
}) => {
  await page.goto("./en/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("the language switcher shows the page content in the new locale", async ({
  page,
}) => {
  await page.goto("./en/");
  await page
    .getByRole("navigation", { name: "Language" })
    .getByRole("link", { name: "lv" })
    .filter({ visible: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/lv\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "lv");
  // From the page's own loader, not only the :lang layout's dictionary.
  await expect(page.locator("h1")).toHaveText(heroTitleLv);
});

test.describe("at 320px", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  for (const path of pages) {
    test(`/${path} does not scroll horizontally`, async ({ page }) => {
      await page.goto(`./${path}`);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("on mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile project only");

  test("touch targets outside Contact are at least 44px", async ({ page }) => {
    await page.goto("./en/");
    const targets = page.locator("header a, footer a");
    // Logo + 3 languages, 2 legal pages + 3 languages + credit.
    expect(await targets.count()).toBe(10);
    for (const target of await targets.all()) {
      const box = await target.boundingBox();
      const name = (await target.textContent()) ?? "";
      expect(box?.width, name).toBeGreaterThanOrEqual(44);
      expect(box?.height, name).toBeGreaterThanOrEqual(44);
    }
  });

  test("contact links are at least 44px", async ({ page }) => {
    await page.goto("./en/");
    const targets = page.locator("#contact a");
    expect(await targets.count()).toBe(4);
    for (const target of await targets.all()) {
      const box = await target.boundingBox();
      const name = (await target.textContent()) ?? "";
      expect(box?.width, name).toBeGreaterThanOrEqual(44);
      expect(box?.height, name).toBeGreaterThanOrEqual(44);
    }
  });
});

test("the hero button lands on Contact, below the header", async ({ page }) => {
  // Jump instead of smooth-scrolling, so the final position can be checked.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./en/");
  await page.getByRole("link", { name: "Contact us" }).click();
  await expect(page).toHaveURL(/#contact$/);
  // The section heading lands below the fixed header, not under it.
  const header = await page.locator("header").boundingBox();
  const heading = page.getByRole("heading", { name: "Get in touch" });
  await expect(heading).toBeInViewport();
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(
    header!.y + header!.height,
  );
});

test("the photo choice survives a language change and a legal page", async ({
  page,
}) => {
  await page.goto("./en/");
  await page
    .getByRole("group", { name: "Riga" })
    .getByRole("button", { name: "C" })
    .click();
  await expect(page.locator("#top img")).toHaveAttribute("src", /riga-c/);
  await page.locator("header").getByRole("link", { name: "lv" }).click();
  await expect(page.locator("h1")).toHaveText(heroTitleLv);
  await expect(page.locator("#top img")).toHaveAttribute("src", /riga-c/);

  await page.getByRole("link", { name: "Privātuma politika" }).click();
  await expect(page.locator("h1")).toHaveText("Privātuma politika");
  await page.goBack();
  await expect(page.locator("#top img")).toHaveAttribute("src", /riga-c/);
});

test.describe("option D", () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test("fits 320px, passes axe and survives a language change", async ({
    page,
  }) => {
    await page.goto("./en/");
    await page.getByRole("button", { name: "D", exact: true }).click();
    for (const [locale, title] of [
      ["en", "Legal advice for businesses and individuals in Latvia"],
      ["lv", "Juridiskā palīdzība uzņēmumiem un privātpersonām Latvijā"],
      ["ru", "Юридическая помощь компаниям и частным лицам в Латвии"],
    ] as const) {
      await page
        .locator("header")
        .getByRole("link", { name: locale, exact: true })
        .click();
      await expect(page.locator("h1")).toHaveText(title);
      await expect(page.locator("#services li")).toHaveCount(6);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map((v) => v.id),
      ).toEqual([]);
    }
  });
});
