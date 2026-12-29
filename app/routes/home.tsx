import { type ShouldRevalidateFunctionArgs } from "react-router";
import { DesignSwitcher } from "~/components/design-switcher";
import { OptionCPage } from "~/components/option-c-page";
import { content } from "~/lib/content";
import { isLocale } from "~/lib/i18n/config";
import type { Route } from "./+types/home";

export async function loader({ params }: Route.LoaderArgs) {
  // The :lang layout already rejects unknown locales; this narrows the type.
  if (!isLocale(params.lang)) throw new Error(`Unknown locale ${params.lang}`);
  const [siteSettings, services, contactInfo] = await Promise.all([
    content.getSiteSettings(params.lang),
    content.getServices(params.lang),
    content.getContactInfo(params.lang),
  ]);
  return { siteSettings, services, contactInfo };
}

// With `ssr: false`, React Router reloads prerendered data only when the
// route's own path params change. This index route has none, so without this
// the language switcher would keep the previous locale's content.
export function shouldRevalidate({
  currentParams,
  nextParams,
  defaultShouldRevalidate,
}: ShouldRevalidateFunctionArgs) {
  return defaultShouldRevalidate || currentParams.lang !== nextParams.lang;
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { heroImages } = loaderData.siteSettings;
  return (
    <>
      <OptionCPage
        {...loaderData}
        heroImage={heroImages[1]!}
        bandImage={heroImages[0]!}
      />
      <DesignSwitcher current="new" />
    </>
  );
}
