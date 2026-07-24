import { t } from "@/lib/typography";

export type HistoryMilestone = {
  year: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  photoCredit: string;
};

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "1851",
    title: "Открытие вокзала",
    description: t(
      "3 августа на вокзал прибыл первый поезд. Здание по проекту Константина Тона стало первым железнодорожным терминалом столицы.",
    ),
    image: "/assets/history/nicholas-i-arrival-1851.jpg",
    imageAlt: t("Приезд Николая I на Петербургский вокзал Москвы, 1851"),
    photoCredit: "В. Ф. Тимм, 1851",
  },
  {
    year: "1889",
    title: "Расширение станции",
    description: t(
      "Вокзал и прилегающая инфраструктура растут вместе с пассажиропотоком на линии Москва — Санкт-Петербург.",
    ),
    image: "/assets/history/nicholas-i-portrait.jpg",
    imageAlt: "Портрет Николая I",
    photoCredit: "Е. И. Ботман",
  },
  {
    year: "1923",
    title: "Октябрьский вокзал",
    description: t(
      "После революции вокзал получает новое имя. Через год, с переименованием Петрограда, он станет Ленинградским.",
    ),
    image: "/assets/history/lenin-moscow-may-1918.jpg",
    imageAlt: "Москва, 1918",
    photoCredit: "П. К. Новицкий, 1918",
  },
  {
    year: "1937",
    title: "Эпоха экспрессов",
    description: t(
      "Маршрут Москва — Ленинград закрепляется как один из главных символов вокзала. Курьерские поезда задают ритм площади.",
    ),
    image: "/assets/history/1931-red-arrow.jpg",
    imageAlt: "Поезд «Красная стрела»",
    photoCredit: "Главархив Москвы",
  },
  {
    year: "1970",
    title: t("Площадь трёх вокзалов"),
    description: t(
      "Здание расширяют, обустраивают раздельные платформы и связывают вокзал со станцией метро «Комсомольская».",
    ),
    image: "/assets/history/1970-komsomolskaya.jpg",
    imageAlt: "Комсомольская площадь, 1970",
    photoCredit: "Wikimedia Commons",
  },
  {
    year: "1991",
    title: "Новая эпоха",
    description: t(
      "Смена эпохи отражается и на вокзале: растёт поток пассажиров, обновляются сервисы и городской контекст площади.",
    ),
    image: "/assets/history/1924-kalanchevka.jpg",
    imageAlt: "Каланчёвская площадь",
    photoCredit: "Wikimedia Commons",
  },
  {
    year: "2026",
    title: "Новая реконструкция",
    description: t(
      "Завершена масштабная реконструкция: фасад, интерьеры, дебаркадер и прямой проход в метро. Вокзал снова открыт для будущего.",
    ),
    image: "/assets/history/2026-facade.jpg",
    imageAlt: t("Ленинградский вокзал после реконструкции"),
    photoCredit: "Wikimedia Commons",
  },
];
