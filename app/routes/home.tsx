import {
  type ShouldRevalidateFunctionArgs,
  useOutletContext,
} from "react-router";
import { HomePage } from "~/components/home-page";
import { OptionDPage } from "~/components/option-d-page";
import { PhotoSwitcher, type PickedOptions } from "~/components/photo-switcher";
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
  const [picked, setPicked] =
    useOutletContext<[PickedOptions, (picked: PickedOptions) => void]>();
  const { heroImages, bandImages } = loaderData.siteSettings;
  return (
    <>
      {picked.optionD ? (
        <OptionDPage
          {...loaderData}
          heroImage={heroImages[1]!}
          bandImage={heroImages[0]!}
        />
      ) : (
        <HomePage
          {...loaderData}
          heroImage={heroImages[picked.hero]!}
          bandImage={bandImages[picked.band]!}
        />
      )}
      <PhotoSwitcher
        counts={{ hero: heroImages.length, band: bandImages.length }}
        picked={picked}
        onPick={setPicked}
      />
    </>
  );
}
