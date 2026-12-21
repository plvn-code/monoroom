/**
 * Store facts — from Instagram @monoroom.ua («MONOROOM | жіночий одяг», 1.3K, 898 posts). Bio: «Стильні образи, які
 * виглядають дорого ✨ · 🚚 Відправка в межах України та закордон · 💳 Безпечна оплата | Обмін/повернення · 👇 Обирай свій
 * образ · t.me/monoroomua». Captions: «Для оформлення замовлень пишіть @MONOROOM23» (Telegram — t.me/MONOROOM23 says
 * «You can contact @MONOROOM23 right away»). No phone, address or showroom are published.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "MONOROOM",
  full: "MONOROOM — жіночий одяг",
  logoText: "MONOROOM",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "telegram" as Chat,
  whatsapp: "" as string,
  telegram: "MONOROOM23" as string,
  /** the brand's Telegram channel (news, new arrivals) */
  channel: "monoroomua",
  instagram: "monoroom.ua",
  city: { ru: "Україна" },
  address: { ru: "" } as { ru: string; kz?: string },
  hours: { ru: "" } as { ru: string; kz?: string },
  mapUrl: "" as string,
  measure: false,
  sizeHelp: true,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Матеріал" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3108",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const channelUrl = `https://t.me/${site.channel}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
