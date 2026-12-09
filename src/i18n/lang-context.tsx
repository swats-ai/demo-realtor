"use client";

import { createContext, useContext, type ReactNode } from "react";
import { defaultLang, type Lang } from "./config";
import { ui } from "./ui";

/* Idioma actual para los componentes de cliente (etiquetas, avisos, aria). */
const LangContext = createContext<Lang>(defaultLang);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useUi = () => ui[useContext(LangContext)];
