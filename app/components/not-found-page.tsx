import { useEffect } from "react";
import { useHref } from "react-router";
import type { Locale } from "~/lib/i18n/config";
import type { Dictionary } from "~/lib/i18n/dictionaries/en";
import { I18nContext } from "~/lib/i18n/use-t";
import { Container } from "./container";
import { Footer } from "./footer";
import { Header } from "./header";
import { SkipLink } from "./skip-link";

interface NotFoundPageProps {
  locale: Locale;
  dictionary: Dictionary;
  firmName: string;
}

/** The 404 page: a short message between the normal header and footer. */
export function NotFoundPage({
  locale,
  dictionary,
  firmName,
}: NotFoundPageProps) {
  const t = dictionary.notFound;
  const home = useHref(`/${locale}/`);

  // 404.html is prerendered in English and picks its locale in the browser,
  // where React doesn't patch the <html lang> it hydrates.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <I18nContext value={{ locale, dictionary }}>
      <title>{`${t.title} · ${firmName}`}</title>
      <SkipLink />
      <Header firmName={firmName} homeHref={home} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* The header is fixed, so the page starts below it. */}
        <Container className="flex flex-col items-center gap-6 pt-40 pb-24 text-center">
          <p className="text-label font-semibold tracking-label text-brand-soft uppercase">
            {t.label}
          </p>
          <h1 className="font-serif text-serif-h2 font-normal text-balance text-ink">
            {t.title}
          </h1>
          <p className="text-lead text-muted">{t.text}</p>
          <a
            href={home}
            className="inline-flex min-h-12 items-center justify-center bg-brand px-7 text-label font-semibold tracking-nav text-on-brand uppercase transition-colors hover:bg-brand-strong"
          >
            {t.home}
          </a>
        </Container>
      </main>
      <Footer firmName={firmName} />
    </I18nContext>
  );
}
