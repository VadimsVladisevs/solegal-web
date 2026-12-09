// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const ru: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Ясность. Честность. Ответственность.",
    heroPlaces: "Рига / Латвия · English / Latviešu / Русский",
    heroCta: "Связаться с нами",
    heroMoreCta: "Подробнее",
    heroImages: [
      {
        src: `${import.meta.env.BASE_URL}images/riga-a.webp`,
        alt: "Крыши и башни церквей Старой Риги",
        position: "20% 40%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(33844464828).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-b.webp`,
        alt: "Старая Рига, вид с Даугавы",
        position: "84% 50%",
        credit: {
          text: "Jorge Franganillo, CC BY 2.0",
          url: "https://commons.wikimedia.org/wiki/File:Riga_(49883238926).jpg",
        },
      },
      {
        src: `${import.meta.env.BASE_URL}images/riga-c.webp`,
        alt: "Старая Рига за Даугавой летом",
        position: "52% 50%",
      },
    ],
    whyTitle: "Почему клиенты выбирают нас",
    why: [
      {
        title: "Ведёт партнёр",
        text: "Каждое дело от первого звонка до результата ведёт партнёр.",
      },
      {
        title: "Три языка",
        text: "Консультируем на английском, латышском и русском, письменно и лично.",
      },
      {
        title: "Понятная оплата",
        text: "До начала работы вы получаете смету, и в счёте нет сюрпризов.",
      },
      {
        title: "Местный опыт",
        text: "Мы знаем латвийские суды, регистры и учреждения по ежедневной практике.",
      },
    ],
    bandImages: [
      {
        src: `${import.meta.env.BASE_URL}images/columns-a.webp`,
        alt: "Белая мраморная колоннада",
        position: "50% 30%",
      },
      {
        src: `${import.meta.env.BASE_URL}images/columns-b.webp`,
        alt: "Освещённый солнцем портик с каменными колоннами",
        position: "50% 36%",
      },
    ],
    metaTitle: "SO Legal — юридическая фирма",
    metaDescription:
      "Понятные юридические консультации для бизнеса и частных лиц. Свяжитесь с SO Legal.",
  },
  services: [
    {
      title: "Корпоративное право",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
    },
    {
      title: "Договоры",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
    },
    {
      title: "Споры и судебные процессы",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
    },
    {
      title: "Трудовое право",
      description:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
    },
    {
      title: "Миграционное право",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
      title: "Защита данных",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
    },
  ],
  contactInfo: {
    people: [
      {
        name: "Имя Фамилия 1",
        email: "name1@example.com",
        phone: "+371 2000 0001",
      },
      {
        name: "Имя Фамилия 2",
        email: "name2@example.com",
        phone: "+371 2000 0002",
      },
    ],
    office: "Рига, Латвия",
  },
  partners: [],
};
