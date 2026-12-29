import { Link } from "react-router";
import type { Photo } from "~/content/types";
import { useLocale, useT } from "~/lib/i18n/use-t";
import { Container } from "./container";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

interface FooterProps {
  firmName: string;
  photoCredits?: NonNullable<Photo["credit"]>[];
}

const footerLink =
  "inline-flex min-h-11 items-center underline-offset-4 hover:text-on-brand hover:underline focus-visible:outline-on-brand";

/** A dark footer with the white logo, the legal pages and the languages. */
export function Footer({ firmName, photoCredits = [] }: FooterProps) {
  const t = useT();
  const locale = useLocale();
  return (
    <footer className="bg-brand-strong pb-safe text-small text-on-brand-muted">
      <Container className="flex flex-col gap-6 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Logo title={firmName} className="w-18 text-on-brand" />
          <ul className="flex flex-col sm:flex-row sm:gap-8">
            <li>
              <Link to={`/${locale}/privacy/`} className={footerLink}>
                {t.legal.privacy}
              </Link>
            </li>
            <li>
              <Link to={`/${locale}/cookies/`} className={footerLink}>
                {t.legal.cookies}
              </Link>
            </li>
          </ul>
          <LanguageSwitcher onBrand className="-ml-3 sm:ml-0" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {firmName}. {t.footer.rights}
          </p>
          {photoCredits.map((credit, i) => (
            <a key={credit.url} href={credit.url} className={footerLink}>
              {t.footer.photo}
              {photoCredits.length > 1 && ` ${i + 1}`}: {credit.text}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}
