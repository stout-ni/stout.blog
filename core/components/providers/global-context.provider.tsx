"use client";

import React from "react";

import type { LocaleDictionary } from "@/lib/locale";

export interface GlobalContextValue {
  lang: string;
  locale: LocaleDictionary;
}
export interface GlobalContextProviderProps {
  lang: string;
  locale: LocaleDictionary;
}

export const GlobalContext = React.createContext<GlobalContextValue>({
  lang: "en",
  locale: {} as LocaleDictionary,
});
export const GlobalContextProvider = ({
  children,
  lang,
  locale,
}: React.PropsWithChildren<GlobalContextProviderProps>) => {
  const value = React.useMemo(() => ({ lang, locale }), [lang, locale]);

  return <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>;
};
