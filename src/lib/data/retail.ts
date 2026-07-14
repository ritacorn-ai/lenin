export type RetailNode = {
  id: string;
  name: string;
  category: "cafe" | "restaurant" | "shop" | "pharmacy" | "bank";
  floor: string;
  location: string;
  description: string;
  hours: string;
  x: number;
  y: number;
};

export const RETAIL_NODES: RetailNode[] = [
  { id: "cofix", name: "Кофикс", category: "cafe", floor: "−1", location: "Галерея B2", description: "Кофе to-go и свежая выпечка", hours: "07:00–23:00", x: 35, y: 62 },
  { id: "drinkit", name: "Дринкит", category: "cafe", floor: "1", location: "Центральный зал", description: "Авторские напитки и смузи", hours: "08:00–22:00", x: 48, y: 45 },
  { id: "oddicoffee", name: "Одди кофе", category: "restaurant", floor: "−1", location: "Галерея B2", description: "Кофе и гриль хот-доги", hours: "08:00–21:00", x: 55, y: 58 },
  { id: "baomoti", name: "Бао Моти", category: "restaurant", floor: "1", location: "Зона питания", description: "Азиатская кухня и бао", hours: "10:00–22:00", x: 42, y: 52 },
  { id: "perekrestok", name: "Перекрёсток Селект", category: "shop", floor: "1", location: "Восточное крыло", description: "Премиальный продуктовый магазин", hours: "07:00–23:00", x: 68, y: 40 },
  { id: "alenka", name: "Алёнка", category: "shop", floor: "−1", location: "Галерея B2", description: "Кондитерские изделия", hours: "08:00–22:00", x: 30, y: 55 },
  { id: "apteka", name: "Аптека 36,6", category: "pharmacy", floor: "1", location: "Сервисная зона", description: "Аптечные товары круглосуточно", hours: "24/7", x: 58, y: 48 },
  { id: "forabank", name: "Форабанк", category: "bank", floor: "−1", location: "Галерея B2", description: "Банковские услуги и банкоматы", hours: "09:00–21:00", x: 38, y: 68 },
  { id: "souvenirs", name: "Сувениры и книги", category: "shop", floor: "1", location: "Главный зал", description: "Книги, сувениры и подарки", hours: "09:00–21:00", x: 62, y: 55 },
  { id: "icecream", name: "Мороженое ЦДМ", category: "cafe", floor: "1", location: "Центральный зал", description: "Фирменное мороженое", hours: "10:00–22:00", x: 52, y: 38 },
];
