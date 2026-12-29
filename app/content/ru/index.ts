// Demo content (dummy data).
import type { LocaleContent } from "../types";

export const ru: LocaleContent = {
  siteSettings: {
    firmName: "SO Legal",
    heroTitle: "Ясность. Честность. Ответственность.",
    heroPlaces: "Юридическая помощь компаниям и частным лицам в Латвии.",
    heroCta: "Связаться с нами",
    heroMoreCta: "Наши услуги",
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
    optionC: {
      heroTitle: "Юридическая помощь компаниям и частным лицам в Латвии",
      heroText:
        "Договоры, споры, трудовое и миграционное право. На латышском, английском и русском.",
    },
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
        "Регистрация компаний, передача долей и соглашения между участниками.",
    },
    {
      title: "Договоры",
      description:
        "Подготовка и проверка договоров, согласование условий и оценка обязательств.",
    },
    {
      title: "Споры и судебные процессы",
      description:
        "Оценка перспектив спора, переговоры о мировом соглашении и представительство в суде.",
    },
    {
      title: "Трудовое право",
      description:
        "Консультации для работников и работодателей по трудовым договорам, спорам и увольнениям.",
    },
    {
      title: "Миграционное право",
      description:
        "Помощь в вопросах вида на жительство, трудоустройства и воссоединения семьи.",
    },
    {
      title: "Защита данных",
      description:
        "Проверка порядка обработки персональных данных и подготовка ответов на запросы граждан.",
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
