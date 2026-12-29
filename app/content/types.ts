// Content types. Each maps 1:1 to a future Sanity document schema (step 10).

export interface Image {
  src: string;
  alt: string;
}

/** A photo that fills its box. */
export interface Photo extends Image {
  /** CSS `object-position`: the part that stays visible when cropped. */
  position: string;
  /** Shown in the footer when the license asks for it. */
  credit?: { text: string; url: string };
}

export interface SiteSettings {
  firmName: string;
  heroTitle: string;
  /** The small line under the title: cities and languages. */
  heroPlaces: string;
  /** Button to Contact. */
  heroCta: string;
  /** Button to Services. */
  heroMoreCta: string;
  /** Options for the customer to compare; one remains after their choice. */
  heroImages: Photo[];
  /** Hero texts of design option D (plan 23). */
  optionD: { heroTitle: string; heroText: string };
  whyTitle: string;
  why: Reason[];
  /** Options for the full-width photo between "why us" and Contact. */
  bandImages: Photo[];
  /** Page title for search results and link previews; defaults to `firmName`. */
  metaTitle?: string;
  metaDescription: string;
}

/** One reason in the "why us" band. */
export interface Reason {
  title: string;
  text: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface ContactPerson {
  name: string;
  email: string;
  /** Display string; the `tel:` link strips the spaces. */
  phone: string;
}

export interface ContactInfo {
  people: ContactPerson[];
  office: string;
}

export interface Partner {
  name: string;
  url?: string;
  logo?: Image;
}

/** Everything one locale provides. */
export interface LocaleContent {
  siteSettings: SiteSettings;
  services: Service[];
  contactInfo: ContactInfo;
  partners: Partner[];
}
