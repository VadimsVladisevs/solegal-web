import { render, screen } from "@testing-library/react";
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
        name: "Юридическая помощь компаниям и частным лицам в Латвии",
      }),
    ).toBeInTheDocument();
  });

  it("shows the credit of both photos without photo controls", async () => {
    renderAt("/en/");
    expect(
      await screen.findAllByRole("link", { name: /^Photo \d: / }),
    ).toHaveLength(2);
    expect(screen.queryByRole("group", { name: "Riga" })).toBeNull();
  });

  it("responds 404 to an unknown locale", async () => {
    const error = await langLoader({
      params: { lang: "de" },
    } as Parameters<typeof langLoader>[0]).catch((e: unknown) => e);
    expect(error).toMatchObject({ init: { status: 404 } });
  });
});
