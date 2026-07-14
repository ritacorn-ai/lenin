export type FloorMeta = {
  id: string;
  label: string;
  title: string;
  elevation: number;
};

export type ZoneIconKind =
  | "luggage"
  | "waiting"
  | "family"
  | "business"
  | "museum"
  | "tickets"
  | "food"
  | "cafe"
  | "toilet"
  | "accessibility"
  | "metro"
  | "transit"
  | "info"
  | "lounge"
  | "coworking"
  | "shop"
  | "entrance"
  | "corridor";

export type FloorZone = {
  name: string;
  description: string;
  icon: ZoneIconKind;
  x: number;
  z: number;
  w: number;
  d: number;
  type: "service" | "commerce" | "transit" | "amenity" | "structure";
  kind?: string;
};

export type FloorData = {
  slab: { w: number; d: number };
  zones: FloorZone[];
};

export const FLOOR_META: FloorMeta[] = [
  { id: "-1", label: "−1", title: "Подземный уровень", elevation: -4 },
  { id: "1", label: "1", title: "Основной зал", elevation: 0 },
  { id: "2", label: "2", title: "Залы ожидания", elevation: 4 },
  { id: "3", label: "3", title: "Лаундж-зоны", elevation: 8 },
  { id: "4", label: "4", title: "Музей и коворкинг", elevation: 12 },
];

/** Calm, muted palette for floor zones */
export const ZONE_KIND_COLORS: Record<string, string> = {
  luggage: "#6d8fa8",
  waiting: "#6b849c",
  family: "#a89472",
  business: "#7d8da3",
  museum: "#9488a0",
  tickets: "#6f9a86",
  food: "#9a8872",
  cafe: "#8f7f6c",
  toilet: "#7a828c",
  accessibility: "#6d8fa8",
  metro: "#688578",
  transit: "#64748b",
  info: "#7086a0",
  lounge: "#7a8ea6",
  coworking: "#7d8da3",
  shop: "#8f8270",
  entrance: "#6b7d8f",
  corridor: "#3d4654",
  default: "#6b7f94",
};

export const FLOOR_DATA: Record<string, FloorData> = {
  "-1": {
    slab: { w: 16, d: 10 },
    zones: [
      {
        name: "Камеры хранения",
        description: "Круглосуточное хранение багажа всех размеров. Касса у входа в галерею.",
        icon: "luggage",
        x: -4.5,
        z: -2,
        w: 4,
        d: 3,
        type: "service",
        kind: "luggage",
      },
      {
        name: "Торговая галерея",
        description: "Перекрёсток Селект, сувениры, аптека и кафе. Проход к метро и подъём на 1 этаж.",
        icon: "shop",
        x: 1.5,
        z: 0,
        w: 7.5,
        d: 5.5,
        type: "commerce",
        kind: "food",
      },
      {
        name: "Переход в метро",
        description: "Прямой выход в вестибюль станции «Комсомольская» кольцевой и красной линий.",
        icon: "metro",
        x: -7.5,
        z: 0,
        w: 3.2,
        d: 2.5,
        type: "transit",
        kind: "metro",
      },
      {
        name: "Главный вход",
        description: "Подземный вход с Комсомольской площади. Лифты и эскалаторы на основной зал.",
        icon: "entrance",
        x: -0.5,
        z: 4,
        w: 3.5,
        d: 1.4,
        type: "transit",
        kind: "entrance",
      },
      {
        name: "Санузлы",
        description: "Туалетные комнаты и комната матери и ребёнка. Доступны для маломобильных пассажиров.",
        icon: "toilet",
        x: 5.5,
        z: -3,
        w: 2.5,
        d: 2,
        type: "amenity",
        kind: "toilet",
      },
      {
        name: "Коридор",
        description: "Связующий проход между камерами хранения, галереей и выходом на метро.",
        icon: "corridor",
        x: -1,
        z: -0.5,
        w: 4,
        d: 1.2,
        type: "structure",
        kind: "corridor",
      },
    ],
  },
  "1": {
    slab: { w: 18, d: 12 },
    zones: [
      {
        name: "Кассы и терминалы",
        description: "Кассы дальнего и пригородного сообщения, терминалы самообслуживания, справочная.",
        icon: "tickets",
        x: -6.5,
        z: -1,
        w: 3.5,
        d: 3,
        type: "service",
        kind: "tickets",
      },
      {
        name: "Инфостойка",
        description: "Справочная служба 24/7. Помощь с маршрутами, расписанием и навигацией по вокзалу.",
        icon: "info",
        x: -2,
        z: 0,
        w: 3,
        d: 2.2,
        type: "service",
        kind: "info",
      },
      {
        name: "Бизнес-зал",
        description: "Премиальное пространство с питанием, Wi-Fi и отдельной зоной посадки на поезд.",
        icon: "business",
        x: 1.5,
        z: -2.5,
        w: 3.5,
        d: 3,
        type: "service",
        kind: "business",
      },
      {
        name: "Семейная комната",
        description: "Пеленальные столики, детский уголок и тихая зона для родителей с детьми.",
        icon: "family",
        x: -5.5,
        z: 3.5,
        w: 3,
        d: 2.5,
        type: "service",
        kind: "family",
      },
      {
        name: "Доступная среда",
        description: "Пункт сопровождения, тактильные указатели и ассистивные технологии для пассажиров.",
        icon: "accessibility",
        x: 4.5,
        z: 2.5,
        w: 3,
        d: 2.5,
        type: "service",
        kind: "accessibility",
      },
      {
        name: "Платформы 1–7",
        description: "Выход на перроны пригородных и дальних поездов. Навигация к электричкам и Сапсану.",
        icon: "transit",
        x: 8.5,
        z: 0,
        w: 2.2,
        d: 10,
        type: "transit",
        kind: "transit",
      },
      {
        name: "Кафе и фуд-корт",
        description: "Кофикс, Дринкит, Одди кофе и перекус. Зона ожидания у исторического зала.",
        icon: "cafe",
        x: 2,
        z: 3.5,
        w: 5,
        d: 2.5,
        type: "commerce",
        kind: "cafe",
      },
      {
        name: "Исторический зал",
        description: "Вестибюль Тона с каслинской лестницей. Главная точка навигации вокзала.",
        icon: "waiting",
        x: -1,
        z: 0,
        w: 5,
        d: 4,
        type: "service",
        kind: "waiting",
      },
    ],
  },
  "2": {
    slab: { w: 18, d: 11 },
    zones: [
      {
        name: "Зал ожидания 1",
        description: "Более 400 посадочных мест, розетки, Wi-Fi MT_FREE и табло отправлений.",
        icon: "waiting",
        x: -5.5,
        z: 0,
        w: 5.5,
        d: 4.5,
        type: "service",
        kind: "waiting",
      },
      {
        name: "Зал ожидания 2",
        description: "Комфортные кресла, зарядные станции и отдельная зона для групп пассажиров.",
        icon: "waiting",
        x: 2.5,
        z: 0,
        w: 5.5,
        d: 4.5,
        type: "service",
        kind: "waiting",
      },
      {
        name: "Зона питания",
        description: "Бао Моти, Алёнка и точки быстрого питания. Столики для ожидающих пассажиров.",
        icon: "food",
        x: 0,
        z: -3.5,
        w: 9,
        d: 3,
        type: "commerce",
        kind: "food",
      },
      {
        name: "Санузлы",
        description: "Санитарные комнаты и душевые для дальних пассажиров. Доступны с лифтов.",
        icon: "toilet",
        x: -7.5,
        z: -3,
        w: 2.5,
        d: 2,
        type: "amenity",
        kind: "toilet",
      },
      {
        name: "Коридор",
        description: "Центральный проход между залами ожидания и зоной питания.",
        icon: "corridor",
        x: -0.5,
        z: 1.5,
        w: 3,
        d: 1,
        type: "structure",
        kind: "corridor",
      },
    ],
  },
  "3": {
    slab: { w: 16, d: 10 },
    zones: [
      {
        name: "Премиум-лаундж",
        description: "Тихая зона с мягкой мебелью, прессой и напитками. Доступ по абонементу или билету.",
        icon: "lounge",
        x: -3.5,
        z: 0,
        w: 6.5,
        d: 4.5,
        type: "service",
        kind: "lounge",
      },
      {
        name: "VIP-зона",
        description: "Индивидуальное обслуживание, приоритетная посадка и персональный ассистент.",
        icon: "business",
        x: 4.5,
        z: -1,
        w: 4.5,
        d: 3.5,
        type: "service",
        kind: "business",
      },
      {
        name: "Терраса ожидания",
        description: "Панорамный вид на площадь трёх вокзалов. Открывается в тёплый сезон.",
        icon: "waiting",
        x: 0,
        z: 3,
        w: 5,
        d: 2,
        type: "service",
        kind: "waiting",
      },
    ],
  },
  "4": {
    slab: { w: 14, d: 9 },
    zones: [
      {
        name: "Музей вокзала",
        description: "Интерактивная экспозиция об истории первого московского вокзала с 1851 года.",
        icon: "museum",
        x: -2.5,
        z: 0,
        w: 6.5,
        d: 5.5,
        type: "service",
        kind: "museum",
      },
      {
        name: "Коворкинг",
        description: "Рабочие места с розетками, тихими кабинами и видом на исторический зал внизу.",
        icon: "coworking",
        x: 4.5,
        z: 0,
        w: 5.5,
        d: 4.5,
        type: "service",
        kind: "coworking",
      },
      {
        name: "Лекторий",
        description: "Пространство для экскурсий, лекций и культурных мероприятий вокзала.",
        icon: "info",
        x: 0,
        z: -2.5,
        w: 4,
        d: 2.5,
        type: "service",
        kind: "info",
      },
    ],
  },
};
