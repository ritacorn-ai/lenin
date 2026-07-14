export type TrainType = "long-distance" | "suburban" | "high-speed";
export type TrainDirection = "departure" | "arrival";

export type TrainEntry = {
  id: string;
  time: string;
  dest: string;
  train: string;
  platform: number;
  status: string;
  type: TrainType;
  direction: TrainDirection;
  routeId: string;
  onTime: boolean;
};

export const LONG_DISTANCE = [
  "Санкт-Петербург",
  "Мурманск",
  "Псков",
  "Петрозаводск",
  "Великий Новгород",
  "Выборг",
] as const;

export const SUBURBAN = [
  "Тверь",
  "Клин",
  "Зеленоград",
  "Конаково",
  "Химки",
  "Солнечногорск",
] as const;

export const DEST_TO_ROUTE: Record<string, string> = {
  "Санкт-Петербург": "spb",
  "Мурманск": "murmansk",
  "Псков": "pskov",
  "Петрозаводск": "petrozavodsk",
  "Великий Новгород": "novgorod",
  "Выборг": "vyborg",
  "Химки": "khimki",
  "Зеленоград": "zelenograd",
  "Солнечногорск": "solnechnogorsk",
  "Клин": "klin",
  "Конаково": "konakovo",
  "Тверь": "tver",
};

export const ALL_TRAINS: TrainEntry[] = [
  { id: "d1", time: "08:30", dest: "Санкт-Петербург", train: "Сапсан 756", platform: 3, status: "По расписанию", type: "high-speed", direction: "departure", routeId: "spb", onTime: true },
  { id: "d2", time: "08:42", dest: "Химки", train: "Электричка 6121", platform: 1, status: "Посадка", type: "suburban", direction: "departure", routeId: "khimki", onTime: true },
  { id: "d3", time: "09:05", dest: "Тверь", train: "Ласточка 701", platform: 7, status: "По расписанию", type: "high-speed", direction: "departure", routeId: "tver", onTime: true },
  { id: "d4", time: "09:15", dest: "Псков", train: "№ 612", platform: 2, status: "Посадка", type: "long-distance", direction: "departure", routeId: "pskov", onTime: true },
  { id: "d5", time: "09:28", dest: "Зеленоград", train: "Электричка 6144", platform: 2, status: "По расписанию", type: "suburban", direction: "departure", routeId: "zelenograd", onTime: true },
  { id: "d6", time: "10:15", dest: "Солнечногорск", train: "Электричка 6201", platform: 3, status: "Задержка 5 мин", type: "suburban", direction: "departure", routeId: "solnechnogorsk", onTime: false },
  { id: "d7", time: "11:00", dest: "Санкт-Петербург", train: "Сапсан 760", platform: 4, status: "Ожидание", type: "high-speed", direction: "departure", routeId: "spb", onTime: true },
  { id: "d8", time: "12:40", dest: "Петрозаводск", train: "№ 628", platform: 4, status: "По расписанию", type: "long-distance", direction: "departure", routeId: "petrozavodsk", onTime: true },
  { id: "d9", time: "13:55", dest: "Клин", train: "Электричка 6312", platform: 2, status: "По расписанию", type: "suburban", direction: "departure", routeId: "klin", onTime: true },
  { id: "d10", time: "14:30", dest: "Великий Новгород", train: "№ 634", platform: 5, status: "По расписанию", type: "long-distance", direction: "departure", routeId: "novgorod", onTime: true },
  { id: "d11", time: "15:20", dest: "Конаково", train: "Электричка 6401", platform: 5, status: "По расписанию", type: "suburban", direction: "departure", routeId: "konakovo", onTime: true },
  { id: "d12", time: "16:10", dest: "Выборг", train: "№ 648", platform: 6, status: "По расписанию", type: "long-distance", direction: "departure", routeId: "vyborg", onTime: true },
  { id: "d13", time: "19:20", dest: "Санкт-Петербург", train: "№ 054А", platform: 5, status: "По расписанию", type: "long-distance", direction: "departure", routeId: "spb", onTime: true },
  { id: "d14", time: "22:10", dest: "Мурманск", train: "№ 016А", platform: 6, status: "По расписанию", type: "long-distance", direction: "departure", routeId: "murmansk", onTime: true },
  { id: "a1", time: "07:55", dest: "Санкт-Петербург", train: "Сапсан 751", platform: 3, status: "Прибыл", type: "high-speed", direction: "arrival", routeId: "spb", onTime: true },
  { id: "a2", time: "08:08", dest: "Химки", train: "Электричка 6108", platform: 1, status: "Прибыл", type: "suburban", direction: "arrival", routeId: "khimki", onTime: true },
  { id: "a3", time: "08:33", dest: "Конаково", train: "Электричка 6133", platform: 5, status: "По расписанию", type: "suburban", direction: "arrival", routeId: "konakovo", onTime: true },
  { id: "a4", time: "09:50", dest: "Зеленоград", train: "Электричка 6150", platform: 2, status: "По расписанию", type: "suburban", direction: "arrival", routeId: "zelenograd", onTime: true },
  { id: "a5", time: "10:40", dest: "Мурманск", train: "№ 015А", platform: 6, status: "По расписанию", type: "long-distance", direction: "arrival", routeId: "murmansk", onTime: true },
  { id: "a6", time: "11:25", dest: "Тверь", train: "Ласточка 702", platform: 7, status: "Задержка 8 мин", type: "high-speed", direction: "arrival", routeId: "tver", onTime: false },
  { id: "a7", time: "13:15", dest: "Псков", train: "№ 611", platform: 2, status: "По расписанию", type: "long-distance", direction: "arrival", routeId: "pskov", onTime: true },
  { id: "a8", time: "14:05", dest: "Клин", train: "Электричка 6305", platform: 2, status: "По расписанию", type: "suburban", direction: "arrival", routeId: "klin", onTime: true },
  { id: "a9", time: "16:50", dest: "Петрозаводск", train: "№ 627", platform: 4, status: "По расписанию", type: "long-distance", direction: "arrival", routeId: "petrozavodsk", onTime: true },
  { id: "a10", time: "18:30", dest: "Великий Новгород", train: "№ 633", platform: 5, status: "По расписанию", type: "long-distance", direction: "arrival", routeId: "novgorod", onTime: true },
];

export type RouteNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "hub" | "long" | "suburban";
};

export const ROUTE_NODES: RouteNode[] = [
  { id: "moscow", label: "Москва", x: 50, y: 52, type: "hub" },
  { id: "spb", label: "Санкт-Петербург", x: 16, y: 18, type: "long" },
  { id: "murmansk", label: "Мурманск", x: 10, y: 6, type: "long" },
  { id: "pskov", label: "Псков", x: 26, y: 34, type: "long" },
  { id: "petrozavodsk", label: "Петрозаводск", x: 20, y: 10, type: "long" },
  { id: "novgorod", label: "В. Новгород", x: 30, y: 28, type: "long" },
  { id: "vyborg", label: "Выборг", x: 14, y: 26, type: "long" },
  { id: "khimki", label: "Химки", x: 48, y: 40, type: "suburban" },
  { id: "zelenograd", label: "Зеленоград", x: 42, y: 26, type: "suburban" },
  { id: "solnechnogorsk", label: "Солнечногорск", x: 34, y: 16, type: "suburban" },
  { id: "klin", label: "Клин", x: 36, y: 10, type: "suburban" },
  { id: "konakovo", label: "Конаково", x: 58, y: 36, type: "suburban" },
  { id: "tver", label: "Тверь", x: 52, y: 16, type: "suburban" },
];

export const ROUTE_PATHS: Record<string, string> = {
  spb: "M50,52 C40,44 26,30 16,18",
  murmansk: "M50,52 C36,38 20,18 10,6",
  pskov: "M50,52 C44,46 34,40 26,34",
  petrozavodsk: "M50,52 C38,38 28,24 20,10",
  novgorod: "M50,52 C46,44 38,36 30,28",
  vyborg: "M50,52 C36,44 24,34 14,26",
  khimki: "M50,52 C50,48 49,44 48,40",
  zelenograd: "M50,52 C48,44 45,34 42,26",
  solnechnogorsk: "M50,52 C44,38 38,26 34,16",
  klin: "M50,52 C46,36 40,22 36,10",
  konakovo: "M50,52 C54,48 56,42 58,36",
  tver: "M50,52 C52,38 52,26 52,16",
};

export type TransportFilter =
  | "all"
  | "long-distance"
  | "suburban"
  | "high-speed"
  | "departures"
  | "arrivals";

export function filterTrains(trains: TrainEntry[], filter: TransportFilter): TrainEntry[] {
  if (filter === "all") return trains;
  if (filter === "departures") return trains.filter((t) => t.direction === "departure");
  if (filter === "arrivals") return trains.filter((t) => t.direction === "arrival");
  return trains.filter((t) => t.type === filter);
}

export const TYPE_LABELS: Record<TrainType, string> = {
  "long-distance": "Дальний",
  suburban: "Пригород",
  "high-speed": "Скоростной",
};
