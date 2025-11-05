export const locales = ["zh", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";

export const localeMeta: Record<Locale, { label: string; htmlLang: string }> = {
  zh: { label: "中文", htmlLang: "zh-Hans" },
  en: { label: "English", htmlLang: "en" },
};

export const localeCookieName = "app-locale";
