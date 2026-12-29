import { type ShouldRevalidateFunctionArgs } from "react-router";
import { DesignSwitcher } from "~/components/design-switcher";
import { HomePage } from "~/components/home-page";
import { content } from "~/lib/content";
import { isLocale } from "~/lib/i18n/config";
import type { Route } from "./+types/previous";

// Temporary, while the customer compares designs (plan 23). The loader repeats
// home.tsx, because one of the two files goes after the choice.
export async function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw new Error(`Unknown locale ${params.lang}`);
  const [siteSettings, services, contactInfo] = await Promise.all([
    content.getSiteSettings(params.lang),
    content.getServices(params.lang),
    content.getContactInfo(params.lang),
  ]);
  return { siteSettings, services, contactInfo };
}

// See home.tsx: without this the language switcher keeps the old content.
export function shouldRevalidate({
  currentParams,
  nextParams,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  return defaultShouldRevalidate || currentParams.lang !== nextParams.lang;
}

export default function Previous({ loaderData }: Route.ComponentProps) {
  const { heroImages, bandImages } = loaderData.siteSettings;
  return (
    <>
      <HomePage
        {...loaderData}
        heroImage={heroImages[1]!}
        bandImage={bandImages[0]!}
      />
      <DesignSwitcher current="previous" />
    </>
  );
}
