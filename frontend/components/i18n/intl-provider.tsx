"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import type { Locale } from "@/lib/shop";
import { storefrontMessages, supportedLocales, isLocale, type MessageCatalog } from "@/lib/i18n/messages";

type IntlContextValue = {
  locale: Locale;
  messages: MessageCatalog;
  setLocale: (locale: Locale) => void;
  t: (path: string, vars?: Record<string, string | number>) => string;
};

const IntlContext = createContext<IntlContextValue | undefined>(undefined);
const STORAGE_KEY = "demo-locale";

function resolveInitialLocale(): Locale {
  if (typeof window === "undefined") {
    return "en";
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && isLocale(stored)) {
    return stored;
  }

  // Default explicitly to English instead of inferring from browser language.
  return "en";
}

function translate(messages: MessageCatalog, path: string, vars: Record<string, string | number> = {}) {
  const keys = path.split(".");
  let result: unknown = messages;

  for (const key of keys) {
    if (typeof result !== "object" || result === null) {
      return path;
    }
    result = (result as Record<string, unknown>)[key];
  }

  if (typeof result !== "string") {
    return path;
  }

  return result.replace(/\{\{(\w+)\}\}/g, (match, varName) => (vars[varName] ?? match).toString());
}

export function IntlProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, next);
    }
  }, []);

  const value = useMemo<IntlContextValue>(() => {
    const messages = storefrontMessages[locale];
    return {
      locale,
      messages,
      setLocale,
      t: (path, vars) => translate(messages, path, vars),
    };
  }, [locale, setLocale]);

  return <IntlContext.Provider value={value}>{children}</IntlContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(IntlContext);
  if (!ctx) {
    throw new Error("useI18n must be used within IntlProvider");
  }
  return ctx;
}

export function useLocales() {
  return supportedLocales;
}
