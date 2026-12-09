// Content types. Each maps 1:1 to a future Sanity document schema (step 10).

export interface Image {
  src: string;
  alt: string;
}

export interface SiteSettings {
  firmName: string;
  heroTitle: string;
  /** The small line under the title: cities and languages. */
  heroPlaces: string;
  /** Button to Contact. */
  heroCta: string;
  /** Button to Team. */
  heroTeamCta: string;
  /** Button to About. */
  heroMoreCta: string;
  heroImage: Image;
  aboutLabel: string;
  aboutTitle: string;
  aboutBody: string[];
  whyTitle: string;
  why: Reason[];
  /** The full-width photo between "why us" and Team. */
  bandImage: Image;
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

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Optional; the UI shows a placeholder without it. */
  photo?: Image;
}

export interface ContactInfo {
  email: string;
  /** Display string; the `tel:` link strips the spaces. */
  phone: string;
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
  team: TeamMember[];
  contactInfo: ContactInfo;
  partners: Partner[];
}
