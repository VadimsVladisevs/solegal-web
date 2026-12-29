import { fireEvent, render, screen, within } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { useLocale, useT } from "~/lib/i18n/use-t";
import Home, { loader as homeLoader } from "./home";
import LangLayout, { loader as langLoader } from "./lang";

function Probe() {
  const t = useT();
  return (
    <p>
      {useLocale()}: {t.services.label}
    </p>
  );
}

// The stub passes untyped params; route loaders expect their generated types.
const stubLoader =
  <Args, Result>(loader: (args: Args) => Result) =>
  (args: unknown) =>
    loader(args as Args);

function renderAt(path: string) {
  const Stub = createRoutesStub([
    {
      path: "/:lang",
      Component: LangLayout,
      loader: stubLoader(langLoader),
      children: [
        {
          index: true,
          Component: Home,
          loader: stubLoader(homeLoader),
        },
        { path: "probe", Component: Probe },
      ],
    },
  ]);
  render(<Stub initialEntries={[path]} />);
}

describe(":lang route", () => {
  it("provides the locale dictionary to useT()", async () => {
    renderAt("/lv/probe");
    expect(await screen.findByText("lv: Pakalpojumi")).toBeInTheDocument();
  });

  it("renders localized content through the content layer", async () => {
    renderAt("/ru/");
    expect(
      await screen.findByRole("heading", {
        name: "Ясность. Честность. Ответственность.",
      }),
    ).toBeInTheDocument();
  });

  it("switches the photos and the hero photo's credit", async () => {
    renderAt("/en/");
    const riga = await screen.findByRole("group", { name: "Riga" });
    const credit = () => screen.queryByRole("link", { name: /^Photo: / });
    expect(screen.getByRole("img", { name: /from the Daugava/ })).toBeVisible();
    expect(credit()).toBeInTheDocument();

    fireEvent.click(within(riga).getByRole("button", { name: "C" }));
    expect(screen.getByRole("img", { name: /in summer/ })).toBeVisible();
    expect(credit()).not.toBeInTheDocument();
    // The other photo keeps its own choice.
    expect(screen.getByRole("img", { name: /marble/ })).toBeVisible();

    const columns = screen.getByRole("group", { name: "Columns" });
    fireEvent.click(within(columns).getByRole("button", { name: "B" }));
    expect(screen.getByRole("img", { name: /portico/ })).toBeVisible();
  });

  it("shows option D, and a photo button returns to the classic design", async () => {
    renderAt("/en/");
    const design = await screen.findByRole("group", { name: "Design" });
    const optionD = within(design).getByRole("button", { name: "D" });
    fireEvent.click(optionD);
    expect(optionD).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("heading", { level: 1, name: /^Legal advice/ }),
    ).toBeVisible();
    // Both of its photos need a credit.
    expect(screen.getAllByRole("link", { name: /^Photo \d: / })).toHaveLength(
      2,
    );

    const riga = screen.getByRole("group", { name: "Riga" });
    fireEvent.click(within(riga).getByRole("button", { name: "A" }));
    expect(optionD).toHaveAttribute("aria-pressed", "false");
    expect(
      screen.getByRole("heading", { level: 1, name: /^Clarity/ }),
    ).toBeVisible();
    expect(screen.getByRole("img", { name: /Old Town roofs/ })).toBeVisible();
  });

  it("responds 404 to an unknown locale", async () => {
    const error = await langLoader({
      params: { lang: "de" },
    } as Parameters<typeof langLoader>[0]).catch((e: unknown) => e);
    expect(error).toMatchObject({ init: { status: 404 } });
  });
});
