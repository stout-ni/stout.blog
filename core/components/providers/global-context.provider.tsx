"use client";

import React from "react";

export interface GlobalContextValue {
  lang: string;
  locale: { [key: string]: string };
}
export interface GlobalContextProviderProps {
  lang: string;
  locale: { [key: string]: string };
}

export const GlobalContext = React.createContext<GlobalContextValue>({
  lang: "en",
  locale: {},
});
export const GlobalContextProvider = ({
  children,
  lang,
  locale,
}: React.PropsWithChildren<GlobalContextProviderProps>) => {
  return <GlobalContext.Provider value={{ lang, locale }}>{children}</GlobalContext.Provider>;
};
