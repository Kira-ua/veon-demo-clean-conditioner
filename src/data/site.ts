// Contacts and facts of Clean Conditioner — only from veon/client.json.
export const contacts = {
  phones: [
    { label: "(063) 682 11 92", href: "tel:+380636821192" },
    { label: "(050) 932 03 89", href: "tel:+380509320389" },
  ],
  email: { label: "pro.sv.kiev@gmail.com", href: "mailto:pro.sv.kiev@gmail.com" },
  telegram: { label: "Telegram @clean_conditioner", href: "https://t.me/clean_conditioner" },
  viber: { label: "Viber +380509320389", href: "viber://chat?number=%2B380509320389" },
  hours: "Пн–Нд 8:00–21:00",
  address: "Київ, Оболонська набережна, 15",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%9A%D0%B8%D1%97%D0%B2%2C+%D0%9E%D0%B1%D0%BE%D0%BB%D0%BE%D0%BD%D1%81%D1%8C%D0%BA%D0%B0+%D0%BD%D0%B0%D0%B1%D0%B5%D1%80%D0%B5%D0%B6%D0%BD%D0%B0%2C+15",
} as const;

export const nav = [
  { href: "#services", label: "Послуги" },
  { href: "#problem", label: "Що сталося?" },
  { href: "#price", label: "Ціна" },
  { href: "#guarantee", label: "Гарантії" },
  { href: "#business", label: "Для бізнесу" },
  { href: "#contacts", label: "Контакти" },
] as const;

/** «Траса»: the path of a split system, block by block. */
export const trace = [
  { id: "hero", label: "Кімната" },
  { id: "services", label: "Послуги" },
  { id: "cleaning", label: "Чистка" },
  { id: "price", label: "Ціна" },
  { id: "guarantee", label: "Гарантії" },
  { id: "brands", label: "Марки" },
  { id: "business", label: "Дах і бізнес" },
  { id: "contacts", label: "Контакти" },
] as const;

export const FUTURE = "Розділ у розробці";
