import { headers } from "next/headers";

import { defaultLocale, localeCookieName, type Locale, locales } from "./config";

function parseAcceptLanguage(value: string | null): Locale | undefined {
  if (!value) {
    return undefined;
  }

  const languageTags = value
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter(Boolean);

  for (const tag of languageTags) {
    if (!tag) continue;
    const exact = locales.find((locale) => locale === tag);
    if (exact) {
      return exact;
    }
    const base = tag.split("-")[0];
    const partial = locales.find((locale) => locale === base);
    if (partial) {
      return partial;
    }
  }

  return undefined;
}

function readCookie(headersList: Headers, name: string): string | undefined {
  const cookieHeader = headersList.get("cookie");
  if (!cookieHeader) {
    return undefined;
  }

  const cookies = cookieHeader.split(";");
  for (const cookie of cookies) {
    const [key, ...valueParts] = cookie.trim().split("=");
    if (key === name) {
      return valueParts.join("=");
    }
  }
  return undefined;
}

export async function getRequestedLocale(): Promise<Locale> {
  const headersList = await headers();
  const cookieLocale = readCookie(headersList, localeCookieName) as Locale | undefined;
  if (cookieLocale && locales.includes(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = headersList.get("accept-language");
  const headerLocale = parseAcceptLanguage(acceptLanguage);
  if (headerLocale) {
    return headerLocale;
  }

  return defaultLocale;
}
