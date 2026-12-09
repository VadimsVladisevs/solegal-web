// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const lv: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Skaidrība. Godīgums. Atbildība.",
    heroPlaces: "Rīga / Latvija · English / Latviešu / Русский",
    heroCta: "Sazināties",
    heroMoreCta: "Uzzināt vairāk",
    heroImages: [
      {
        src: `${import.meta.env.BASE_URL}images/riga-a.webp`,
        alt: "Vecrīgas jumti un baznīcu torņi",
        position: "20% 40%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(33844464828).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-b.webp`,
        alt: "Vecrīga, skats no Daugavas",
        position: "84% 50%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(49883238926).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-c.webp`,
        alt: "Vecrīga pāri Daugavai vasarā",
        position: "52% 50%",
      },
    ],
    whyTitle: "Kāpēc klienti izvēlas mūs",
    why: [
      {
        title: "Vada partneris",
        text: "Katru lietu no pirmā zvana līdz rezultātam vada partneris.",
      },
      {
        title: "Trīs valodas",
        text: "Konsultējam angļu, latviešu un krievu valodā, rakstiski un klātienē.",
      },
      {
        title: "Skaidra samaksa",
        text: "Pirms darba sākuma saņemat tāmi, un rēķinā nav pārsteigumu.",
      },
      {
        title: "Vietējā pieredze",
        text: "Latvijas tiesas, reģistrus un iestādes pazīstam no ikdienas prakses.",
      },
    ],
    bandImages: [
      {
        src: `${import.meta.env.BASE_URL}images/columns-a.webp`,
        alt: "Balta marmora kolonāde",
        position: "50% 30%",
      },
      {
        src: `${import.meta.env.BASE_URL}images/columns-b.webp`,
        alt: "Saules apspīdēts portiks ar akmens kolonnām",
        position: "50% 36%",
      },
    ],
    metaTitle: "SO Legal — juridiskais birojs",
    metaDescription:
      "Skaidras juridiskās konsultācijas uzņēmumiem un privātpersonām. Sazinieties ar SO Legal.",
  },
  services: [
    {
      title: "Komerctiesības",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    },
    {
      title: "Līgumi",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    },
    {
      title: "Strīdi un tiesvedība",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
    },
    {
      title: "Darba tiesības",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
    },
    {
      title: "Migrācijas tiesības",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
      title: "Datu aizsardzība",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
    },
  ],
  contactInfo: {
    people: [
      {
        name: "Vārds Uzvārds 1",
        email: "name1@example.com",
        phone: "+371 2000 0001",
      },
      {
        name: "Vārds Uzvārds 2",
        email: "name2@example.com",
        phone: "+371 2000 0002",
      },
    ],
    office: "Rīga, Latvija",
  },
  partners: [],
};
