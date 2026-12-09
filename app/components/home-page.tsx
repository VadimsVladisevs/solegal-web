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
 * bordered service cards with icons, a green "why us" band and contact.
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
        className="relative grid min-h-[min(calc(100svh-var(--spacing-photo-switcher)),54rem)] place-items-end overflow-hidden bg-brand-strong text-center text-on-brand"
      >
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          style={{ objectPosition: heroImage.position }}
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover motion-safe:animate-slow-zoom"
        />
        {/* Darkens the photo behind the text only (full at its 9rem top padding), so the sky stays light. */}
        <div className="relative w-full bg-linear-to-b from-ink/0 via-ink/60 via-[9rem] to-ink/64">
          <Container className="flex flex-col items-center gap-6 pt-36 pb-28">
            <h1 className="font-serif text-display font-normal text-balance text-on-brand">
              {siteSettings.heroTitle}
            </h1>
            <p className="text-small font-medium tracking-wide uppercase">
              {siteSettings.heroPlaces}
            </p>
            <div className="mt-6 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full max-w-80 items-center justify-center bg-on-brand-muted px-7 text-label font-semibold tracking-nav text-brand-strong uppercase transition-colors hover:bg-on-brand sm:w-auto focus-visible:outline-on-brand"
              >
                {siteSettings.heroCta}
              </a>
              <a
                href="#services"
                className="inline-flex min-h-12 w-full max-w-80 items-center justify-center bg-brand px-7 text-label font-semibold tracking-nav text-on-brand uppercase transition-colors hover:bg-brand-soft sm:w-auto focus-visible:outline-on-brand"
              >
                {siteSettings.heroMoreCta}
              </a>
            </div>
          </Container>
        </div>
        <a
          href="#services"
          aria-label={t.hero.scrollCue}
          className="absolute bottom-6 left-1/2 flex min-h-11 min-w-11 -translate-x-1/2 flex-col items-center gap-2 focus-visible:outline-on-brand"
        >
          <span
            aria-hidden="true"
            className="h-10 w-px bg-linear-to-b from-on-brand/0 to-on-brand"
          />
          <span
            aria-hidden="true"
            className="relative h-7 w-4.5 rounded-full border-[1.5px] border-on-brand"
          >
            <span className="absolute top-1.5 left-1/2 -ml-px h-1.5 w-0.5 rounded-full bg-on-brand motion-safe:animate-wheel" />
          </span>
        </a>
      </section>

      <section id="services" className="py-16 md:py-24">
        <Container>
          <Title label={t.services.label} title={t.services.title} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = serviceIcons[i % serviceIcons.length]!;
              return (
                <article
                  key={service.title}
                  className="group flex flex-col items-center gap-4 border border-brand bg-surface px-8 py-9 text-center transition duration-300 hover:-translate-y-1 hover:bg-brand-strong"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-11 text-brand-soft transition-colors group-hover:text-on-brand-muted"
                  />
                  <h3 className="text-small font-semibold tracking-nav text-brand uppercase transition-colors group-hover:text-on-brand-muted">
                    {service.title}
                  </h3>
                  <p className="text-small text-muted transition-colors group-hover:text-on-brand">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand-strong py-16 text-on-brand md:py-24">
        <span
          aria-hidden="true"
          className="absolute -bottom-16 -left-16 size-64 rotate-45 bg-brand"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-10 left-30 size-16 rotate-45 bg-brand-soft"
        />
        <span
          aria-hidden="true"
          className="absolute -top-24 -right-24 size-56 rotate-45 border border-on-brand-muted/40"
        />
        <Container className="relative">
          <Title
            label={siteSettings.firmName}
            title={siteSettings.whyTitle}
            onBrand
          />
          <div className="mt-12 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {siteSettings.why.map((item, i) => {
              const Icon = whyIcons[i % whyIcons.length]!;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center gap-3"
                >
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className="size-11 text-on-brand-muted"
                  />
                  <h3 className="text-label font-semibold tracking-label uppercase">
                    {item.title}
                  </h3>
                  <p className="text-small text-on-brand">{item.text}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <div className="h-56 overflow-hidden md:h-90">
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
  "flex flex-col items-center gap-2 border-t-3 border-brand bg-surface px-6 py-9 text-center";
const contactLink =
  "inline-flex min-h-11 items-center gap-3 text-body font-medium break-all text-ink hover:text-brand";

interface TitleProps {
  label: string;
  title: string;
  onBrand?: boolean;
}

/** Centered label, serif H2 and a short vertical rule. */
function Title({ label, title, onBrand = false }: TitleProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p
        className={`text-label font-semibold tracking-label uppercase ${onBrand ? "text-on-brand-muted" : "text-brand-soft"}`}
      >
        {label}
      </p>
      <h2
        className={`font-serif text-serif-h2 font-normal text-balance ${onBrand ? "text-on-brand" : "text-ink"}`}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={`mt-2 h-10 w-px ${onBrand ? "bg-on-brand-muted" : "bg-brand"}`}
      />
    </div>
  );
}
