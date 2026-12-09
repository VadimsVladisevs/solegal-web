// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const lv: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Skaidrība. Godīgums. Atbildība.",
    heroPlaces: "Rīga / Latvija · English / Latviešu / Русский",
    heroCta: "Sazināties",
    heroTeamCta: "Mūsu komanda",
    heroMoreCta: "Uzzināt vairāk",
    heroImage: {
      src: `${import.meta.env.BASE_URL}images/riga.jpg`,
      alt: "Rīgas panorāma pāri Daugavai",
    },
    aboutLabel: "Par mums",
    aboutTitle: "Neliels birojs ar dziļām zināšanām",
    aboutBody: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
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
    bandImage: {
      src: `${import.meta.env.BASE_URL}images/columns.jpg`,
      alt: "Baltas klasiskas kolonnas",
    },
    metaTitle: "SO Legal — juridiskais birojs",
    metaDescription:
      "Skaidras juridiskās konsultācijas uzņēmumiem un privātpersonām. Iepazīstieties ar SO Legal komandu un sazinieties ar mums.",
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
      title: "Nekustamais īpašums",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
      title: "Datu aizsardzība",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
    },
  ],
  team: [
    {
      name: "Anna Bērziņa",
      role: "Vadošā partnere",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      name: "Jānis Ozols",
      role: "Partneris",
      bio: "Sed do eiusmod tempor incididunt ut labore et dolore.",
    },
    {
      name: "Jeļena Petrova",
      role: "Juriste",
      bio: "Ut enim ad minim veniam, quis nostrud exercitation.",
    },
  ],
  contactInfo: {
    email: "info@example.com",
    phone: "+371 2000 0000",
    office: "Rīga, Latvija",
  },
  partners: [],
};
