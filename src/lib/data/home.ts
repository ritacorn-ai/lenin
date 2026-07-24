import { t } from "@/lib/typography";

export const INTRO_LINES = [
  t("Первый железнодорожный вокзал в Москве,"),
  t("расположенный в сердце крупнейшего"),
  t("в мире транспортного узла"),
  t("«Площадь трех\u00A0вокзалов»"),
] as const;

export const INTRO_TEXT = INTRO_LINES.join(" ");

export type FeatureCard = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  accent?: string;
};

export const FEATURE_CARDS: FeatureCard[] = [
  {
    id: "years",
    eyebrow: "Наследие",
    title: t("175+ лет истории"),
    description: t(
      "Первый вокзал Москвы хранит память о железной дороге от Николая I до Сапсана — и открывает новую главу.",
    ),
    image: "/assets/history/nicholas-i-arrival-1851.jpg",
    accent: "175+",
  },
  {
    id: "reconstruction",
    eyebrow: "2024–2026",
    title: "Полная реконструкция",
    description: t(
      "Фасад, интерьеры, дебаркадер и инженерные системы обновлены без потери исторического облика.",
    ),
    image: "/assets/history/2026-facade.jpg",
    accent: "100%",
  },
  {
    id: "hub",
    eyebrow: "Транспорт",
    title: t("Единый транспортный хаб"),
    description: t(
      "Прямой выход к метро «Комсомольская», пригородным и дальним направлениям в одном контуре.",
    ),
    image: "/assets/history/1970-komsomolskaya.jpg",
    accent: "3",
  },
  {
    id: "comfort",
    eyebrow: "Комфорт",
    title: t("Больше пространства для ожидания"),
    description: t(
      "Пять залов, более тысячи мест, зарядка, Wi‑Fi и зоны для семей и деловых пассажиров.",
    ),
    image: "/assets/history/2013-interior.jpg",
    accent: "1000+",
  },
  {
    id: "services",
    eyebrow: "Сервисы",
    title: t("Всё необходимое рядом"),
    description: t(
      "Кассы, камеры хранения, медпункт, бизнес-зал, детские зоны и туристический центр.",
    ),
    image: "/assets/history/1924-kalanchevka.jpg",
    accent: "40+",
  },
  {
    id: "future",
    eyebrow: "Будущее",
    title: t("Вокзал нового поколения"),
    description: t(
      "Навигация, доступная среда и цифровые сервисы делают путь через вокзал понятным и спокойным.",
    ),
    image: "/assets/history/1931-red-arrow.jpg",
    accent: "2026",
  },
];

export const STACKING_INTRO = t(
  "Ленинградский вокзал объединяет историческое наследие, современную инфраструктуру и транспортные связи Москвы и Северо-Запада России.",
);

export const FOOTER = {
  address: "Москва, Комсомольская площадь, д.\u00A03.",
  phone: "+7 495 539-54-54",
  phoneMobile: "3210 с\u00A0мобильного",
  email: "info@leningradsky.ru",
  links: [
    {
      id: "web",
      label: "Веб-страница",
      href: "#",
      icon: "/assets/brand/icon-web.svg",
    },
    {
      id: "max",
      label: "MAX",
      href: "https://max.ru",
      icon: "/assets/brand/icon-max.svg",
    },
  ],
} as const;
