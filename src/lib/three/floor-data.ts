export type FloorMeta = {
  id: string;
  label: string;
  title: string;
  elevation: number;
};

export type FloorZone = {
  name: string;
  x: number;
  z: number;
  w: number;
  d: number;
  type: "service" | "commerce" | "transit" | "amenity";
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

export const ZONE_KIND_COLORS: Record<string, string> = {
  luggage: "#6ee7ff",
  waiting: "#4d8fff",
  family: "#e8c56a",
  business: "#a78bfa",
  museum: "#f472b6",
  tickets: "#34d399",
  food: "#fb923c",
  cafe: "#fb923c",
  toilet: "#8b95a8",
  accessibility: "#6ee7ff",
  metro: "#34d399",
  default: "#4d8fff",
};

export const FLOOR_DATA: Record<string, FloorData> = {
  "-1": {
    slab: { w: 16, d: 10 },
    zones: [
      { name: "Камеры хранения", x: -4, z: -2, w: 3.5, d: 2.5, type: "service", kind: "luggage" },
      { name: "Торговая галерея", x: 1, z: 0, w: 7, d: 5, type: "commerce", kind: "food" },
      { name: "Метро", x: -7, z: 0, w: 3, d: 2, type: "transit", kind: "metro" },
      { name: "Вход", x: -1, z: 4, w: 3, d: 1.2, type: "transit" },
      { name: "Санузлы", x: 5, z: -3, w: 2, d: 1.5, type: "amenity", kind: "toilet" },
    ],
  },
  "1": {
    slab: { w: 18, d: 12 },
    zones: [
      { name: "Кассы", x: -6, z: -1, w: 3, d: 2.5, type: "service", kind: "tickets" },
      { name: "Инфостойка", x: -2, z: 0, w: 2.5, d: 2, type: "service" },
      { name: "Бизнес-зал", x: 1.5, z: -2, w: 3, d: 2.5, type: "service", kind: "business" },
      { name: "Семейная комната", x: -5, z: 3, w: 2.5, d: 2, type: "service", kind: "family" },
      { name: "Доступная среда", x: 4, z: 2, w: 2.5, d: 2, type: "service", kind: "accessibility" },
      { name: "Платформы", x: 8, z: 0, w: 2, d: 10, type: "transit" },
      { name: "Кафе", x: 2, z: 3, w: 4, d: 2, type: "commerce", kind: "cafe" },
    ],
  },
  "2": {
    slab: { w: 18, d: 11 },
    zones: [
      { name: "Зал ожидания 1", x: -5, z: 0, w: 5, d: 4, type: "service", kind: "waiting" },
      { name: "Зал ожидания 2", x: 2, z: 0, w: 5, d: 4, type: "service", kind: "waiting" },
      { name: "Зона питания", x: 0, z: -3, w: 8, d: 2.5, type: "commerce", kind: "food" },
      { name: "Санузлы", x: -7, z: -3, w: 2, d: 1.5, type: "amenity", kind: "toilet" },
    ],
  },
  "3": {
    slab: { w: 16, d: 10 },
    zones: [
      { name: "Премиум-лаундж", x: -3, z: 0, w: 6, d: 4, type: "service", kind: "waiting" },
      { name: "VIP-зона", x: 4, z: -1, w: 4, d: 3, type: "service", kind: "business" },
    ],
  },
  "4": {
    slab: { w: 14, d: 9 },
    zones: [
      { name: "Музей вокзала", x: -2, z: 0, w: 6, d: 5, type: "service", kind: "museum" },
      { name: "Коворкинг", x: 4, z: 0, w: 5, d: 4, type: "service", kind: "business" },
    ],
  },
};
