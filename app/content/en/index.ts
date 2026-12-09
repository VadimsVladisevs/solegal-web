// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const en: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Clarity. Integrity. Commitment.",
    heroPlaces: "Riga / Latvia · English / Latviešu / Русский",
    heroCta: "Contact us",
    heroMoreCta: "Learn more",
    heroImages: [
      {
        src: `${import.meta.env.BASE_URL}images/riga-a.webp`,
        alt: "Old Town roofs and church towers in Riga",
        position: "20% 40%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(33844464828).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-b.webp`,
        alt: "Riga Old Town seen from the Daugava",
        position: "84% 50%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(49883238926).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-c.webp`,
        alt: "Riga Old Town across the Daugava in summer",
        position: "52% 50%",
      },
    ],
    whyTitle: "Why clients choose us",
    why: [
      {
        title: "Partner-led",
        text: "Every matter is led by a partner from the first call to the result.",
      },
      {
        title: "Three languages",
        text: "We advise in English, Latvian and Russian, in writing and in person.",
      },
      {
        title: "Clear fees",
        text: "You get an estimate before work starts and no surprises on the invoice.",
      },
      {
        title: "Local knowledge",
        text: "We know the Latvian courts, registers and authorities from daily practice.",
      },
    ],
    bandImages: [
      {
        src: `${import.meta.env.BASE_URL}images/columns-a.webp`,
        alt: "White marble colonnade",
        position: "50% 30%",
      },
      {
        src: `${import.meta.env.BASE_URL}images/columns-b.webp`,
        alt: "Sunlit portico with stone columns",
        position: "50% 36%",
      },
    ],
    metaTitle: "SO Legal — law firm",
    metaDescription:
      "Clear legal advice for business and private clients. Get in touch with SO Legal.",
  },
  services: [
    {
      title: "Corporate law",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    },
    {
      title: "Contracts",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    },
    {
      title: "Disputes and litigation",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
    },
    {
      title: "Employment law",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
    },
    {
      title: "Immigration law",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
      title: "Data protection",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
    },
  ],
  contactInfo: {
    people: [
      {
        name: "Name Surname 1",
        email: "name1@example.com",
        phone: "+371 2000 0001",
      },
      {
        name: "Name Surname 2",
        email: "name2@example.com",
        phone: "+371 2000 0002",
      },
    ],
    office: "Riga, Latvia",
  },
  partners: [],
};
