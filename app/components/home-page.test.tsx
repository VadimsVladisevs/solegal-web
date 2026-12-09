import { screen } from "@testing-library/react";
import { localContent } from "~/lib/content/local-source";
import { HomePage } from "./home-page";
import { renderAt } from "./test-utils";

describe("HomePage", () => {
  const { heroImages, bandImages } = localContent.lv.siteSettings;
  const heroImage = heroImages[0]!;
  const bandImage = bandImages[0]!;

  beforeEach(() => {
    renderAt(
      "/lv/",
      <HomePage
        {...localContent.lv}
        heroImage={heroImage}
        bandImage={bandImage}
      />,
    );
  });

  it("shows the texts and photos of the content layer", () => {
    const { siteSettings, contactInfo } = localContent.lv;
    expect(
      screen.getByRole("heading", { level: 1, name: siteSettings.heroTitle }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: siteSettings.whyTitle }),
    ).toBeInTheDocument();
    for (const image of [heroImage, bandImage]) {
      expect(screen.getByRole("img", { name: image.alt })).toHaveAttribute(
        "src",
        image.src,
      );
    }
    expect(screen.getByText(contactInfo.office)).toBeInTheDocument();
  });

  it("renders each person's email and phone as tap-to-act links", () => {
    for (const n of [1, 2]) {
      expect(
        screen.getByRole("heading", { name: `Vārds Uzvārds ${n}` }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: `name${n}@example.com` }),
      ).toHaveAttribute("href", `mailto:name${n}@example.com`);
      // The display string keeps its spaces; the tel: link drops them.
      expect(
        screen.getByRole("link", { name: `+371 2000 000${n}` }),
      ).toHaveAttribute("href", `tel:+3712000000${n}`);
    }
  });
});
