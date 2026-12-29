import { Outlet, data, useHref, useMatch } from "react-router";
import { Footer } from "~/components/footer";
import { Header } from "~/components/header";
import { SkipLink } from "~/components/skip-link";
import { content } from "~/lib/content";
import { isLocale } from "~/lib/i18n/config";
import { I18nContext } from "~/lib/i18n/use-t";
import { seoMeta } from "~/lib/seo/meta";
import { indexable, siteUrl } from "../../site";
import type { Route } from "./+types/lang";

export async function loader({ params }: Route.LoaderArgs) {
  if (!isLocale(params.lang)) throw data(null, { status: 404 });
  const locale = params.lang;
  const [dictionary, siteSettings, contactInfo] = await Promise.all([
    content.getDictionary(locale),
    content.getSiteSettings(locale),
    content.getContactInfo(locale),
  ]);
  // The firm has no shared address yet (step 16), so search engines get the
  // first person's.
  const [person] = contactInfo.people;
  // Read at build time (prerender); the env never reaches the browser.
  const seo = {
    siteUrl,
    indexable,
    title: siteSettings.metaTitle || siteSettings.firmName,
    description: siteSettings.metaDescription,
    email: person!.email,
    phone: person!.phone,
  };
  return {
    locale,
    dictionary,
    firmName: siteSettings.firmName,
    heroCredit: siteSettings.heroImages[1]?.credit,
    // The new design also shows this photo, in its band (plan 23).
    bandCredit: siteSettings.heroImages[0]?.credit,
    seo,
  };
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [];
  const { locale, firmName, seo } = loaderData;
  return seoMeta({
    ...seo,
    basePath: import.meta.env.BASE_URL,
    locale,
    firmName,
  });
}

export default function LangLayout({ loaderData }: Route.ComponentProps) {
  const { locale, firmName, heroCredit, bandCredit } = loaderData;
  const homeHref = useHref(`/${locale}/`);
  const isNew = useMatch("/:lang") !== null;
  const isPrevious = useMatch("/:lang/previous") !== null;
  const isHome = isNew || isPrevious;
  const credits = isNew ? [heroCredit, bandCredit] : [heroCredit];
  return (
    <I18nContext value={loaderData}>
      <SkipLink />
      <Header firmName={firmName} homeHref={isHome ? undefined : homeHref} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Outlet />
      </main>
      <Footer
        firmName={firmName}
        photoCredits={credits.filter((credit) => credit !== undefined)}
      />
    </I18nContext>
  );
}
