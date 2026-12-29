// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const lv: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Skaidrība. Godīgums. Atbildība.",
    heroPlaces: "Juridiskā palīdzība uzņēmumiem un privātpersonām Latvijā.",
    heroCta: "Sazināties",
    heroMoreCta: "Mūsu pakalpojumi",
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
    optionD: {
      heroTitle: "Juridiskā palīdzība uzņēmumiem un privātpersonām Latvijā",
      heroText:
        "Līgumi, strīdi, darba un migrācijas tiesības. Latviešu, angļu un krievu valodā.",
    },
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
        "Uzņēmumu dibināšana, kapitāldaļu atsavināšana un dalībnieku vienošanās.",
    },
    {
      title: "Līgumi",
      description:
        "Līgumu sagatavošana un pārbaude, pārrunas par noteikumiem un saistību izvērtēšana.",
    },
    {
      title: "Strīdi un tiesvedība",
      description:
        "Strīda risinājumu izvērtēšana, izlīguma sarunas un pārstāvība tiesā.",
    },
    {
      title: "Darba tiesības",
      description:
        "Konsultācijas darba devējiem un darbiniekiem par darba līgumiem, strīdiem un darba attiecību izbeigšanu.",
    },
    {
      title: "Migrācijas tiesības",
      description:
        "Palīdzība uzturēšanās atļauju, nodarbinātības un ģimenes apvienošanas jautājumos.",
    },
    {
      title: "Datu aizsardzība",
      description:
        "Personas datu apstrādes izvērtēšana un atbildes uz datu subjektu pieprasījumiem.",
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
