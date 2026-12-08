function normalizeSiteUrl(url: string) {
  const trimmed = url.replace(/\/$/, "");
  return trimmed.replace(/^https?:\/\/mastertut\.kz$/i, "https://www.mastertut.kz");
}

export const siteConfig = {
  name: "MasterTut",
  shortName: "MasterTut",
  description:
    "Ремонт и установка бытовой и коммерческой техники в Алматы и Алматинской области для квартир, частных домов, ресторанов, кафе и профессиональных кухонь.",
  phoneDisplay: "+7 777 342 6900",
  phoneHref: "tel:+77773426900",
  phoneDigits: "77773426900",
  whatsappDisplay: "+7 777 342 6900",
  whatsappDigits: "77773426900",
  city: "Алматы",
  serviceArea: "Алматы и Алматинская область",
  // Сайт открывается по адресу с www (mastertut.kz перенаправляет на www),
  // поэтому canonical, sitemap и разметка тоже должны указывать на www.
  siteUrl: normalizeSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mastertut.kz",
  ),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  defaultWhatsappText:
    "Здравствуйте! Нужен ремонт или установка техники в Алматы или Алматинской области. Подскажите, пожалуйста, ближайшее время выезда.",
} as const;

export function getWhatsappUrl(message: string = siteConfig.defaultWhatsappText) {
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
