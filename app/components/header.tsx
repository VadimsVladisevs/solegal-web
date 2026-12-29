import { useScrolled } from "~/lib/use-scrolled";
import { Container } from "./container";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

interface HeaderProps {
  firmName: string;
  /**
   * The home page URL, on pages without the hero (legal pages, the 404):
   * the logo links there and the header stays solid.
   */
  homeHref?: string;
}

/**
 * The logo on a white chevron plate between diagonal green bands, over the
 * hero photo; solid white once the page scrolls. On phones the plate sits on
 * the left, so the languages fit on the right.
 */
export function Header({ firmName, homeHref = "" }: HeaderProps) {
  const scrolled = useScrolled();
  const solid = scrolled || homeHref !== "";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b pt-safe transition-colors duration-300 ${solid ? "border-line bg-surface" : "border-transparent bg-brand-strong sm:bg-transparent"}`}
    >
      {/* Diagonal bands either side of the plate (decoration). */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 50"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-300 ${solid ? "opacity-0" : ""}`}
      >
        <g className="max-sm:hidden">
          <polygon
            points="0,0 575,0 535,50 0,50"
            className="fill-brand-strong"
          />
          <polygon
            points="1025,0 1600,0 1600,50 1065,50"
            className="fill-brand-strong"
          />
          <polygon points="0,0 380,0 300,50 0,50" className="fill-brand/60" />
          <polygon
            points="1220,0 1600,0 1600,50 1300,50"
            className="fill-brand/60"
          />
        </g>
        <polygon
          points="720,0 1600,0 1600,50 880,50"
          className="fill-brand sm:hidden"
        />
      </svg>

      <Container className="relative flex h-header items-center justify-end">
        <LanguageSwitcher onBrand={!solid} className="-mr-3" />
      </Container>

      <a
        href={`${homeHref}#top`}
        className={`absolute top-0 left-4 flex w-30 justify-center pt-3 transition-[height] duration-300 sm:left-1/2 sm:w-[min(20rem,44vw)] sm:-translate-x-1/2 ${solid ? "h-header" : "h-27 bg-surface [clip-path:polygon(0_0,100%_0,100%_78%,50%_100%,0_78%)] sm:h-26 sm:[clip-path:polygon(0_0,100%_0,100%_75%,50%_100%,0_75%)]"}`}
      >
        <Logo
          title={firmName}
          className={`h-fit w-16 text-ink ${solid ? "" : "sm:w-20"}`}
        />
      </a>
    </header>
  );
}
