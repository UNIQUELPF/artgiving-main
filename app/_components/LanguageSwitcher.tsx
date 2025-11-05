'use client';

import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";

import { localeCookieName } from "../i18n/config";
import { useLocale } from "../i18n/locale-context";
import { useTranslations } from "../i18n/use-translations";

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const { buttonLabel, ariaLabel } = useTranslations((messages) => messages.common.languageSwitcher);

  const handleSwitch = useCallback(() => {
    const nextLocale = locale === "zh" ? "en" : "zh";
    const expires = new Date();
    expires.setFullYear(expires.getFullYear() + 1);
    document.cookie = `${localeCookieName}=${nextLocale}; path=/; max-age=31536000; expires=${expires.toUTCString()}`;
    router.push(pathname);
    router.refresh();
  }, [locale, pathname, router]);

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={ariaLabel}
      className="inline-flex items-center gap-2 rounded-full bg-foreground/10 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-foreground/80 transition hover:bg-foreground/15 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/40 dark:bg-foreground/20 dark:text-foreground/90"
    >
      {buttonLabel}
    </button>
  );
}
