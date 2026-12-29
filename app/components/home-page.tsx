import {
  Award,
  Building2,
  FileText,
  Globe,
  Languages,
  type LucideIcon,
  Mail,
  MapPin,
  Phone,
  Receipt,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import type {
  ContactInfo,
  Photo,
  Service,
  SiteSettings,
} from "~/content/types";
import { useT } from "~/lib/i18n/use-t";
import { Container } from "./container";

const serviceIcons: LucideIcon[] = [
  Building2,
  FileText,
  Scale,
  Users,
  Globe,
  ShieldCheck,
];
const whyIcons: LucideIcon[] = [Award, Languages, Receipt, MapPin];

interface HomePageProps {
  siteSettings: SiteSettings;
  services: Service[];
  contactInfo: ContactInfo;
  heroImage: Photo;
  bandImage: Photo;
}

/**
 * The one-page site: a photo hero with a centered serif tagline,
 * service summaries with icons, a green "why us" band and contact.
 */
export function HomePage({
  siteSettings,
  services,
  contactInfo,
  heroImage,
  bandImage,
}: HomePageProps) {
  const t = useT();

  return (
    <>
      <section
        id="top"
        className="relative grid min-h-[min(calc(100svh-var(--spacing-design-switcher)),54rem)] place-items-end overflow-hidden bg-brand-strong text-center text-on-brand"
      >
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          style={{ objectPosition: heroImage.position }}
          fetchPriority="high"
          className="absolute inset-x-0 bottom-0 h-[calc(100%-var(--spacing-header))] w-full object-cover sm:h-full"
        />
        {/* Darkens the photo behind the text only (full at its 9rem top padding), so the sky stays light. */}
        <div className="relative w-full bg-linear-to-b from-ink/0 via-ink/60 via-[9rem] to-ink/64">
          <Container className="flex flex-col items-center gap-4 pt-36 pb-14 md:pb-24">
            <h1 className="font-serif text-display font-normal text-balance text-on-brand">
              {siteSettings.heroTitle}
            </h1>
            <p className="max-w-xl text-body text-balance md:text-lg">
              {siteSettings.heroPlaces}
            </p>
            <div className="mt-4 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full max-w-80 items-center justify-center bg-on-brand px-7 text-small font-semibold text-brand-strong transition-colors motion-safe:active:scale-98 hover:bg-on-brand-muted sm:w-auto focus-visible:outline-on-brand"
              >
                {siteSettings.heroCta}
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 w-full max-w-80 items-center justify-center border border-on-brand/80 px-7 text-small font-semibold text-on-brand transition-colors motion-safe:active:scale-98 hover:bg-on-brand/15 sm:w-auto focus-visible:outline-on-brand"
              >
                {siteSettings.heroMoreCta}
              </a>
            </div>
          </Container>
        </div>
      </section>

      <section id="services" className="py-16 md:py-24">
        <Container>
          <Title title={t.services.title} />
          <div className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length]!;
              return (
                <article
                  key={service.title}
                  className="grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-2 border-t border-line py-6 sm:flex sm:flex-col sm:py-9"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="row-span-2 size-8 text-brand-soft sm:mb-3 sm:size-10"
                  />
                  <h3 className="font-serif text-h2 leading-tight text-brand-strong">
                    {service.title}
                  </h3>
                  <p className="text-body leading-relaxed text-muted">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand-strong py-16 text-on-brand md:py-24">
        <Container>
          <Title
            label={siteSettings.firmName}
            title={siteSettings.whyTitle}
            onBrand
          />
          <div className="mt-12 grid gap-8 sm:text-center sm:grid-cols-2 lg:grid-cols-4">
            {siteSettings.why.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length]!;
              return (
                <div
                  key={item.title}
                  className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 sm:flex sm:flex-col sm:items-center"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="row-span-2 size-9 text-on-brand-muted sm:mb-2"
                  />
                  <h3 className="text-body font-semibold">{item.title}</h3>
                  <p className="text-small text-on-brand">{item.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <div className="h-40 overflow-hidden md:h-64">
        <img
          src={bandImage.src}
          alt={bandImage.alt}
          style={{ objectPosition: bandImage.position }}
          loading="lazy"
          className="size-full object-cover"
        />
      </div>

      <section id="contact" className="bg-tint py-16 md:py-24">
        <Container>
          <Title label={t.contact.label} title={t.contact.title} />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {contactInfo.people.map((person) => (
              <div key={person.name} className={contactCard}>
                <h3 className="mb-3 font-serif text-h2 font-medium text-ink">
                  {person.name}
                </h3>
                <a href={`mailto:${person.email}`} className={contactLink}>
                  <Mail
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-brand-soft"
                  />
                  {person.email}
                </a>
                <a
                  href={`tel:${person.phone.replace(/\s/g, "")}`}
                  className={contactLink}
                >
                  <Phone
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="size-5 shrink-0 text-brand-soft"
                  />
                  {person.phone}
                </a>
              </div>
            ))}
            <div className={contactCard}>
              <MapPin
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-9 text-brand-soft"
              />
              <p className="text-label font-semibold tracking-label text-brand-soft uppercase">
                {t.contact.office}
              </p>
              <p className="text-h3 font-medium text-ink">
                {contactInfo.office}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

const contactCard =
  "flex flex-col items-center gap-2 border-t border-line bg-surface px-6 py-9 text-center";
const contactLink =
  "inline-flex min-h-11 items-center gap-3 text-body font-medium max-w-full wrap-anywhere text-ink underline-offset-4 hover:text-brand hover:underline";

interface TitleProps {
  label?: string;
  title: string;
  onBrand?: boolean;
}

/** Centered label, serif H2 and a short horizontal rule. */
function Title({ label, title, onBrand = false }: TitleProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {label && (
        <p
          className={`text-label font-semibold tracking-label uppercase ${onBrand ? "text-on-brand-muted" : "text-brand-soft"}`}
        >
          {label}
        </p>
      )}
      <h2
        className={`font-serif text-serif-h2 font-normal text-balance ${onBrand ? "text-on-brand" : "text-ink"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-2 h-px w-12 ${onBrand ? "bg-on-brand-muted" : "bg-brand"}`}
      />
    </div>
  );
}
