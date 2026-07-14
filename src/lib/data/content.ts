export const HERO_LINES = [
  { id: "title", text: "ЛЕНИНГРАДСКИЙ ВОКЗАЛ", progress: [0.02, 0.14], size: "hero" as const },
  { id: "first", text: "ПЕРВЫЙ ВОКЗАЛ МОСКВЫ", progress: [0.1, 0.24], size: "large" as const },
  { id: "history", text: "175 ЛЕТ ИСТОРИИ", progress: [0.2, 0.34], size: "large" as const },
  { id: "future", text: "ПЕРЕОСМЫСЛЕН ДЛЯ БУДУЩЕГО", progress: [0.3, 0.46], size: "large" as const },
  { id: "comfort", text: "БОЛЬШЕ КОМФОРТА", progress: [0.42, 0.56], size: "medium" as const },
  { id: "possibilities", text: "БОЛЬШЕ ВОЗМОЖНОСТЕЙ", progress: [0.5, 0.66], size: "medium" as const },
] as const;

export const QUICK_NAV = [
  { id: "timetable", label: "Расписание", emoji: "🚆", href: "#transport" },
  { id: "map", label: "Схема вокзала", emoji: "🗺", href: "#floors" },
  { id: "services", label: "Сервисы", emoji: "✨", href: "#services" },
  { id: "food", label: "Где поесть", emoji: "🍴", href: "#retail" },
  { id: "family", label: "Детям", emoji: "👶", href: "#services" },
  { id: "business", label: "Бизнес-зал", emoji: "💼", href: "#services" },
  { id: "history", label: "История", emoji: "🏛", href: "#history" },
] as const;

export const HERO_STAGES_LABELS = [
  "Подлёт",
  "Вход",
  "Зал",
  "Масштаб",
  "Подъём",
  "Переход",
] as const;

export const RECONSTRUCTION_STATS = [
  { value: 100, suffix: "%", label: "обновлены инженерные системы", unit: "percent" },
  { value: 1000, suffix: "+", label: "мест ожидания", unit: "count" },
  { value: 5, suffix: "", label: "залов ожидания", unit: "count" },
  { value: 220, suffix: "+", label: "элементов навигации", unit: "count" },
  { value: 40, suffix: "+", label: "кафе и сервисов", unit: "count" },
  { value: 800, suffix: " м²", label: "транспортная мозаика", unit: "area" },
] as const;

export const RECONSTRUCTION_HEADLINE =
  "Масштабная реконструкция превратила первый вокзал Москвы в современный транспортный хаб мирового уровня";
