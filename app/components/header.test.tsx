import { screen, within } from "@testing-library/react";
import { Header } from "./header";
import { renderAt } from "./test-utils";

function setup(homeHref?: string) {
  renderAt("/en/", <Header firmName="SO Legal" homeHref={homeHref} />);
  return screen.getByRole("banner");
}

const logoLink = () =>
  screen.getByRole("img", { name: "SO Legal" }).closest("a");

describe("Header", () => {
  it("has only the logo and the languages", () => {
    const header = setup();
    expect(logoLink()).toHaveAttribute("href", "#top");
    expect(within(header).getAllByRole("link")).toHaveLength(4);
    expect(within(header).queryByRole("button")).not.toBeInTheDocument();
  });

  it("is green over the hero photo", () => {
    expect(setup()).not.toHaveClass("bg-surface");
  });

  it("is solid and links to the home page when homeHref is set", () => {
    expect(setup("/en/")).toHaveClass("bg-surface");
    expect(logoLink()).toHaveAttribute("href", "/en/#top");
  });
});
