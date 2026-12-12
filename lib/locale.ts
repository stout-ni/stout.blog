import { cache } from "react";

import "server-only";
import { notFound } from "next/navigation";

import { hasLocale, type Locale } from "./i18n";

import type en from "@/locales/en.json";

export type LocaleDictionary = Record<keyof typeof en, string>;
export type LocaleKey = keyof LocaleDictionary;

const LOCALE_LOADERS: Record<Locale, () => Promise<LocaleDictionary>> = {
  en: () => import("@/locales/en.json").then((module) => module.default),
  zh: () => import("@/locales/zh.json").then((module) => module.default satisfies LocaleDictionary),
};

export { hasLocale, type Locale };

export const getLocale = cache(async (locale: string): Promise<LocaleDictionary> => {
  if (!hasLocale(locale)) {
    notFound();
  }

  return LOCALE_LOADERS[locale]();
});
