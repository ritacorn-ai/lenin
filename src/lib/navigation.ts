export type AppPage = "home" | "schedule" | "scheme" | "services" | "faq";

export const NAV_ITEMS: { id: AppPage; label: string }[] = [
  { id: "home", label: "Главная" },
  { id: "schedule", label: "Расписание" },
  { id: "scheme", label: "Схема\u00A0вокзала" },
  { id: "services", label: "Сервисы" },
  { id: "faq", label: "Частые\u00A0вопросы" },
];

export function pageFromHash(hash: string): AppPage {
  const value = hash.replace(/^#\/?/, "").split("?")[0].toLowerCase();
  if (value === "schedule" || value === "raspisanie") return "schedule";
  if (value === "scheme" || value === "schema" || value === "map") return "scheme";
  if (value === "services" || value === "servisy") return "services";
  if (value === "faq" || value === "questions") return "faq";
  return "home";
}

export function hashForPage(page: AppPage): string {
  return page === "home" ? "#/" : `#/${page}`;
}
