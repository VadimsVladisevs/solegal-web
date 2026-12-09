// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const ru: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Ясность. Честность. Ответственность.",
    heroPlaces: "Рига / Латвия · English / Latviešu / Русский",
    heroCta: "Связаться с нами",
    heroTeamCta: "Наша команда",
    heroMoreCta: "Подробнее",
    heroImage: {
      src: `${import.meta.env.BASE_URL}images/riga.jpg`,
      alt: "Панорама Риги за Даугавой",
    },
    aboutLabel: "О нас",
    aboutTitle: "Небольшая фирма с глубокой экспертизой",
    aboutBody: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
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
    bandImage: {
      src: `${import.meta.env.BASE_URL}images/columns.jpg`,
      alt: "Белые классические колонны",
    },
    metaTitle: "SO Legal — юридическая фирма",
    metaDescription:
      "Понятные юридические консультации для бизнеса и частных лиц. Познакомьтесь с командой SO Legal и свяжитесь с нами.",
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
      title: "Недвижимость",
      description:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
    },
    {
      title: "Защита данных",
      description:
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur.",
    },
  ],
  team: [
    {
      name: "Анна Берзиня",
      role: "Управляющий партнёр",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    },
    {
      name: "Янис Озолс",
      role: "Партнёр",
      bio: "Sed do eiusmod tempor incididunt ut labore et dolore.",
    },
    {
      name: "Елена Петрова",
      role: "Юрист",
      bio: "Ut enim ad minim veniam, quis nostrud exercitation.",
    },
  ],
  contactInfo: {
    email: "info@example.com",
    phone: "+371 2000 0000",
    office: "Рига, Латвия",
  },
  partners: [],
};
