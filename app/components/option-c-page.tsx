import "@fontsource/spectral/300.css";
import type {
  ContactInfo,
  Photo,
  Service,
  SiteSettings,
} from "~/content/types";
import { useT } from "~/lib/i18n/use-t";
import { Container } from "./container";

interface OptionCPageProps {
  siteSettings: SiteSettings;
  services: Service[];
  contactInfo: ContactInfo;
  heroImage: Photo;
  bandImage: Photo;
}

/**
 * Design option C (plan 23): a plain headline, left-aligned sections, services
 * as a ruled list, a slanted photo band and contacts on green.
 */
export function OptionCPage({
  siteSettings,
  services,
  contactInfo,
  heroImage,
  bandImage,
}: OptionCPageProps) {
  const t = useT();

  return (
    <>
      {/* On phones the photo sits above the text; on wider screens the water
          fades to dark behind it. The headline never covers the skyline. */}
      <section
        id="top"
        className="relative overflow-hidden bg-brand-strong pt-header text-on-brand sm:grid sm:min-h-[clamp(40rem,calc(100svh-var(--spacing-design-switcher)),54rem)] sm:items-end sm:bg-ink sm:pt-0"
      >
        <div className="relative h-[clamp(15rem,40svh,22rem)] overflow-hidden sm:absolute sm:inset-x-0 sm:top-0 sm:h-[84%] sm:mask-b-from-70% sm:mask-b-to-100%">
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            fetchPriority="high"
            className="absolute inset-x-0 -top-[8%] h-[180%] w-full object-cover object-[95%_50%] sm:top-0 sm:h-full sm:object-[84%_60%]"
          />
        </div>
        <div className="relative w-full sm:bg-linear-to-b sm:from-ink/0 sm:via-ink/60 sm:via-[4rem] sm:to-ink/0">
          <Container className="flex flex-col items-start gap-4 pt-8 pb-10 sm:pt-16 sm:pb-16">
            <h1 className="max-w-[34ch] font-display text-headline font-light text-balance">
              {siteSettings.optionC.heroTitle}
            </h1>
            <p className="max-w-xl text-body text-balance md:text-lead">
              {siteSettings.optionC.heroText}
            </p>
            <div className="mt-4 flex w-full flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex min-h-12 grow items-center justify-center bg-on-brand px-7 text-small font-semibold text-brand-strong transition-colors hover:bg-on-brand-muted focus-visible:outline-on-brand sm:grow-0"
              >
                {siteSettings.heroCta}
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 grow items-center justify-center border border-on-brand/80 px-7 text-small font-semibold text-on-brand transition-colors hover:bg-on-brand/15 focus-visible:outline-on-brand sm:grow-0"
              >
                {siteSettings.heroMoreCta}
              </a>
            </div>
          </Container>
        </div>
      </section>

      <section id="services" className="py-16 md:py-28">
        <Container className="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-14">
          <h2 className="font-display text-serif-h2 font-light text-balance text-ink lg:sticky lg:top-28 lg:self-start">
            {t.services.title}
          </h2>
          <ul className="border-b border-line">
            {services.map((service) => (
              <li
                key={service.title}
                className="grid gap-x-10 gap-y-2 border-t border-line py-5 md:grid-cols-2 md:items-center md:py-7"
              >
                <h3 className="font-display text-h2 font-light text-brand">
                  {service.title}
                </h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* The roofs in the lower half of the photo, cut like the header bands. */}
      <div className="relative h-[clamp(13rem,30vw,27rem)] overflow-hidden">
        <img
          src={bandImage.src}
          alt={bandImage.alt}
          loading="lazy"
          className="absolute inset-x-0 -top-[124%] h-[240%] w-full max-w-none object-cover object-[32%_50%]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-surface [clip-path:polygon(0_0,16%_0,6%_100%,0_100%)]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-brand [clip-path:polygon(94%_0,100%_0,100%_100%,84%_100%)]"
        />
      </div>

      <section id="contact" className="bg-brand py-16 text-on-brand md:py-28">
        <Container>
          <h2 className="font-display text-serif-h2 font-light text-balance">
            {t.contact.title}
          </h2>
          <div className="mt-10 grid gap-9 md:mt-16 md:grid-cols-2 md:gap-16">
            {contactInfo.people.map((person) => (
              <div
                key={person.name}
                className="flex flex-col items-start max-md:not-first:border-t max-md:not-first:border-on-brand/40 max-md:not-first:pt-9"
              >
                <h3 className="mb-4 font-display text-serif-h2 font-light">
                  {person.name}
                </h3>
                <a
                  href={`tel:${person.phone.replace(/\s/g, "")}`}
                  className={`${contactLink} text-h3 font-medium`}
                >
                  {person.phone}
                </a>
                <a href={`mailto:${person.email}`} className={contactLink}>
                  {person.email}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-t border-on-brand/40 pt-5 md:mt-16">
            <p>
              {t.contact.office}: {contactInfo.office}
            </p>
            <a
              href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(contactInfo.office)}`}
              className={`${contactLink} font-semibold underline`}
            >
              {t.contact.map}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}

const contactLink =
  "inline-flex min-h-11 max-w-full items-center wrap-anywhere underline-offset-4 hover:underline focus-visible:outline-on-brand";
