import { LOCAL_PHONE, TOLL_FREE_PHONE } from "@/data/site";
import type { FooterInfo } from "./types";

export type ContactRow = { label: string; value: string; href?: string; note?: string };

const norm = (s: string) => s.trim().toLowerCase();
const TG = ["telegram", "телеграм", "тг", "tg"];
const VK = ["vk", "вк", "вконтакте"];

// Основные телефоны общие для всех страниц. Из панели можно добавить отдельный номер.
export function contactRows(f: FooterInfo): ContactRow[] {
  const pick = (names: string[]) => f.socials.find((s) => names.includes(norm(s.label)));
  const tg = pick(TG);
  const vk = pick(VK);
  const rest = f.socials.filter((s) => s !== tg && s !== vk);
  const phoneDigits = f.phone.replace(/\D/g, "").replace(/^8(?=\d{10}$)/, "7");
  const additionalPhone = phoneDigits && ![TOLL_FREE_PHONE, LOCAL_PHONE].some(
    (phone) => phone.href.replace(/\D/g, "") === phoneDigits,
  );
  return [
    { label: "Адрес", value: f.address },
    { label: "Телефон", ...TOLL_FREE_PHONE },
    { label: "Городской", ...LOCAL_PHONE },
    ...(additionalPhone ? [{ label: "Доп. телефон", value: f.phone }] : []),
    { label: "E-mail", value: f.email },
    { label: "Telegram", value: tg?.href ?? "", href: tg?.href },
    { label: "VK", value: vk?.href ?? "", href: vk?.href },
    ...rest.map((s) => ({ label: s.label, value: s.href, href: s.href })),
  ];
}
