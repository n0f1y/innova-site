export const memberships = {
  none: "Нерезидент",
  light: "Резидент «Лайт»",
  full: "Резидент «Полный»",
} as const;

export const bookingOptions = [
  { id: "desk-pc", group: "coworking", title: "Рабочее место с компьютером", details: "4 рабочих места", price: 550 },
  { id: "desk", group: "coworking", title: "Рабочее место без компьютера", details: "6 рабочих мест", price: 430 },
  { id: "hall", group: "rooms", title: "Конференц-зал", details: "До 20 человек", price: 2700 },
  { id: "meeting", group: "rooms", title: "Переговорная", details: "Для деловых встреч и переговоров", price: 1700 },
] as const;

export const hourlyPrice = (price: number) => `${new Intl.NumberFormat("ru-RU").format(price)} ₽/час`;
