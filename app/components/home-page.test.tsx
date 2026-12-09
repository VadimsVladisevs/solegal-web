import { screen } from "@testing-library/react";
import { localContent } from "~/lib/content/local-source";
import { HomePage } from "./home-page";
import { renderAt } from "./test-utils";

describe("HomePage", () => {
  beforeEach(() => {
    renderAt("/lv/", <HomePage {...localContent.lv} />);
  });

  it("shows the texts and photos of the content layer", () => {
    const { siteSettings, contactInfo } = localContent.lv;
    expect(
      screen.getByRole("heading", { level: 1, name: siteSettings.heroTitle }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: siteSettings.whyTitle }),
    ).toBeInTheDocument();
    for (const image of [siteSettings.heroImage, siteSettings.bandImage]) {
      expect(screen.getByRole("img", { name: image.alt })).toHaveAttribute(
        "src",
        image.src,
      );
    }
    expect(screen.getByText(contactInfo.office)).toBeInTheDocument();
  });

  it("renders email and phone as tap-to-act links", () => {
    expect(
      screen.getByRole("link", { name: "info@example.com" }),
    ).toHaveAttribute("href", "mailto:info@example.com");
    // The display string keeps its spaces; the tel: link drops them.
    expect(
      screen.getByRole("link", { name: "+371 2000 0000" }),
    ).toHaveAttribute("href", "tel:+37120000000");
  });
});
