'use client';

import { useMessages } from "./locale-context";
import type { Messages } from "./messages";

export function useTranslations<T>(selector: (messages: Messages) => T): T {
  const messages = useMessages();
  return selector(messages);
}
