'use client';

import { useTheme } from "./theme-provider";
import { useTranslations } from "../i18n/use-translations";

export function ThemeToggle() {
  const { theme, toggleTheme, isReady } = useTheme();
  const themeTexts = useTranslations((messages) => messages.common.theme);

  if (!isReady) {
    return null;
  }

  const isDark = theme === "dark";
  const label = isDark ? themeTexts.toggleToLight : themeTexts.toggleToDark;
  const sunIcon = (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 4.5a1 1 0 0 1 1 1V7a1 1 0 1 1-2 0V5.5a1 1 0 0 1 1-1zm6.364 1.136a1 1 0 0 1 1.414 1.414L18.364 8.5a1 1 0 1 1-1.414-1.414l1.414-1.45zM19.5 11a1 1 0 1 1 0 2H18a1 1 0 1 1 0-2h1.5zM17.657 18.364a1 1 0 0 1-1.414 1.414L15.086 18.5a1 1 0 1 1 1.414-1.414l1.157 1.278zM12 17.5a1 1 0 0 1 1 1V20a1 1 0 1 1-2 0v-1.5a1 1 0 0 1 1-1zm-5.657.864a1 1 0 0 1-1.414-1.414L6.086 17.5a1 1 0 0 1 1.414 1.414l-1.157 1.278zM5.5 11a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2h1.5zM6.343 5.636A1 1 0 0 1 7.757 4.222L8.914 5.5A1 1 0 0 1 7.5 6.914L6.343 5.636zM12 8a4 4 0 1 1 0 8a4 4 0 0 1 0-8z" />
    </svg>
  );

  const moonIcon = (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="group inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-foreground/15 via-foreground/10 to-foreground/5 text-foreground shadow-sm shadow-foreground/20 ring-1 ring-foreground/10 transition hover:-translate-y-0.5 hover:ring-foreground/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/40 dark:from-foreground/30 dark:via-foreground/20 dark:to-foreground/10"
      aria-label={label}
    >
      {isDark ? moonIcon : sunIcon}
    </button>
  );
}
