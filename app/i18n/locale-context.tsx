'use client';

import { createContext, useContext, useMemo } from "react";

import type { Locale } from "./config";
import type { Messages } from "./messages";

type LocaleContextValue = {
  locale: Locale;
  messages: Messages;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  locale: Locale;
  messages: Messages;
  children: React.ReactNode;
};

export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const value = useMemo(
    () => ({
      locale,
      messages,
    }),
    [locale, messages],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocaleContext() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocaleContext must be used within a LocaleProvider");
  }
  return value;
}

export function useMessages() {
  return useLocaleContext().messages;
}

export function useLocale() {
  return useLocaleContext().locale;
}
