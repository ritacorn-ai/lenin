import { t } from "@/lib/typography";

export type ServiceCategory =
  | "comfort"
  | "family"
  | "accessibility"
  | "travel"
  | "business"
  | "tourism";

export type Service = {
  id: string;
  title: string;
  category: ServiceCategory;
  floor: string;
  description: string;
  features: string[];
};

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: "comfort", label: "Комфорт" },
  { id: "family", label: "Семья" },
  { id: "accessibility", label: "Доступность" },
  { id: "travel", label: "Путешествие" },
  { id: "business", label: "Бизнес" },
  { id: "tourism", label: "Туризм" },
];

export const SERVICES: Service[] = [
  {
    id: "waiting",
    title: "Залы ожидания",
    category: "comfort",
    floor: "2–3 этаж",
    description: t("Пять залов с более чем 1000 посадочных мест, зарядкой и Wi-Fi."),
    features: ["Кресла премиум-класса", t("Зоны для групп"), "Питомцы разрешены"],
  },
  {
    id: "wifi",
    title: "Wi-Fi и зарядка",
    category: "comfort",
    floor: t("По всему вокзалу"),
    description: t("Сеть MT_FREE и розетки в каждой зоне ожидания."),
    features: ["Бесплатный Wi-Fi", "USB и Type-C", "Рабочие зоны"],
  },
  {
    id: "family",
    title: t("Комната для семей"),
    category: "family",
    floor: "1 этаж",
    description: t("Пространство для родителей с детьми: пеленальные, игровая зона."),
    features: ["Детский клуб", "Пеленальные комнаты", "Коляски"],
  },
  {
    id: "kids",
    title: "Детский клуб",
    category: "family",
    floor: "1 этаж",
    description: t("Безопасная игровая зона под присмотром персонала."),
    features: ["Аниматоры", "Игровое оборудование", t("Wi-Fi для родителей")],
  },
  {
    id: "access",
    title: "Доступная среда",
    category: "accessibility",
    floor: "Все уровни",
    description: t("Пандусы, лифты, тактильная навигация и ассистивные технологии."),
    features: ["Тактильные полосы", "Лифты", "Кнопки вызова"],
  },
  {
    id: "medical",
    title: "Медпункт",
    category: "accessibility",
    floor: "1 этаж",
    description: t("Круглосуточная медицинская помощь пассажирам."),
    features: ["Первая помощь", "Аптечный пункт", "Доступ 24/7"],
  },
  {
    id: "tickets",
    title: "Кассы и билеты",
    category: "travel",
    floor: "1 этаж",
    description: t("Кассы, терминалы и мобильная покупка билетов."),
    features: ["12 касс", "Терминалы", "QR-билеты"],
  },
  {
    id: "luggage",
    title: "Камеры хранения",
    category: "travel",
    floor: "−1 этаж",
    description: t("Круглосуточное хранение багажа всех размеров."),
    features: ["400+ ячеек", "Доставка багажа", "VIP-ячейки"],
  },
  {
    id: "business",
    title: "Бизнес-зал",
    category: "business",
    floor: "1 этаж",
    description: t("Премиальное пространство для деловых путешественников."),
    features: ["Переговорные", "Кофе-бар", "Душевые"],
  },
  {
    id: "cowork",
    title: "Коворкинг",
    category: "business",
    floor: "4 этаж",
    description: t("Рабочие места с видом на исторический зал."),
    features: ["Мониторы", "Тихие зоны", "Печать"],
  },
  {
    id: "tourist",
    title: "Туристический центр",
    category: "tourism",
    floor: "1 этаж",
    description: t("Информация о Москве, экскурсии и городские карты."),
    features: ["Экскурсии", "Карты", "Сувениры"],
  },
  {
    id: "museum",
    title: "Музей вокзала",
    category: "tourism",
    floor: "4 этаж",
    description: t("История первого московского вокзала в интерактивном формате."),
    features: ["Архив", "Экспозиция", "VR-тур"],
  },
];
