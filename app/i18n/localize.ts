import type { Locale } from "./config";

export type LocaleEntry<T = string> = {
  zh: T;
  en: T;
};

export const localized = <T = string>(zh: T, en: T): LocaleEntry<T> => ({
  zh,
  en,
});

type ResolvedValue<T> = T extends LocaleEntry<infer V>
  ? V
  : T extends (infer U)[]
    ? ResolvedValue<U>[]
    : T extends object
      ? { [K in keyof T]: ResolvedValue<T[K]> }
      : T;

export type ResolvedLocaleValue<T> = ResolvedValue<T>;

export function resolveLocalizedValue<T>(value: T, locale: Locale): ResolvedValue<T> {
  if (Array.isArray(value)) {
    return value.map((item) => resolveLocalizedValue(item, locale)) as ResolvedValue<T>;
  }

  if (value && typeof value === "object") {
    if ("zh" in (value as Record<string, unknown>) && "en" in (value as Record<string, unknown>)) {
      return (value as Record<Locale, unknown>)[locale] as ResolvedValue<T>;
    }

    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, val]) => [
        key,
        resolveLocalizedValue(val, locale),
      ]),
    ) as ResolvedValue<T>;
  }

  return value as ResolvedValue<T>;
}
