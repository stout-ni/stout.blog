import "server-only";
import { notFound } from "next/navigation";

const LOCALES = {
  en: () => import("@/locales/en.json").then((module) => module.default),
  zh: () => import("@/locales/zh.json").then((module) => module.default),
};

export type Locale = keyof typeof LOCALES;

export const hasLocale = (locale: string): locale is Locale => locale in LOCALES;

export const getLocale = async (locale: string) => {
  if (!hasLocale(locale)) notFound();

  return LOCALES[locale]();
};
