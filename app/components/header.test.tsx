import { fireEvent, screen, within } from "@testing-library/react";
import { Header } from "./header";
import { renderAt } from "./test-utils";

function setup(path = "/en/", homeHref?: string) {
  renderAt(path, <Header firmName="SO Legal" homeHref={homeHref} />);
  const button = document.querySelector<HTMLElement>("button[aria-controls]")!;
  const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
  return { button, panel };
}

describe("Header", () => {
  it("links the logo to the top of the page", () => {
    setup();
    const logo = screen.getByRole("img", { name: "SO Legal" });
    expect(logo.closest("a")).toHaveAttribute("href", "#top");
  });

  it("opens a menu with every section, in the page locale", () => {
    const { button, panel } = setup("/ru/");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(panel).not.toBeVisible();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(panel).toBeVisible();
    expect(screen.getByRole("button", { name: "Закрыть" })).toHaveFocus();
    const nav = screen.getByRole("navigation", { name: "Основная навигация" });
    expect(
      within(nav)
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual([
      ["О нас", "#about"],
      ["Услуги", "#services"],
      ["Команда", "#team"],
      ["Контакты", "#contact"],
    ]);
  });

  it("closes when a link is followed", () => {
    const { button, panel } = setup();
    fireEvent.click(button);
    fireEvent.click(screen.getByRole("link", { name: "Contact" }));
    expect(panel).not.toBeVisible();
  });

  it("closes on Escape and returns focus to the button", () => {
    const { button, panel } = setup();
    fireEvent.click(button);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(panel).not.toBeVisible();
    expect(button).toHaveFocus();
  });

  it("is transparent over the hero photo", () => {
    setup();
    expect(screen.getByRole("banner")).not.toHaveClass("bg-surface");
  });

  it("is solid and links to the home page when homeHref is set", () => {
    const { button } = setup("/en/missing", "/en/");
    expect(screen.getByRole("banner")).toHaveClass("bg-surface");
    fireEvent.click(button);
    expect(screen.getByRole("link", { name: "Team" })).toHaveAttribute(
      "href",
      "/en/#team",
    );
  });
});
