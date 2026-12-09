"use client";

import { ButtonLink } from "@/components/library/ui";
import { localize } from "@/i18n/config";
import { useLang } from "@/i18n/lang-context";

const copy = {
  es: {
    eyebrow: "Página no encontrada",
    title: "Esta dirección no existe. Todavía.",
    text: "La página que buscabas se movió o nunca se construyó. Las casas, los barrios y el blog siguen donde los dejaste.",
    home: "Volver a la puerta principal",
    browse: "Ver propiedades",
  },
  en: {
    eyebrow: "Page not found",
    title: "This address does not exist. Yet.",
    text: "The page you were looking for has moved or was never built. The homes, the neighborhoods and the Journal are all still where you left them.",
    home: "Back to the front door",
    browse: "Browse homes",
  },
};

export default function NotFound() {
  const lang = useLang();
  const c = copy[lang];
  return (
    <section className="flex min-h-[80vh] items-center bg-ink pt-20 text-bone">
      <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
        <p className="eyebrow text-amber-soft">{c.eyebrow}</p>
        <h1 className="font-display mt-4 max-w-3xl text-balance text-[2.8rem] font-medium leading-[1.02] sm:text-[4rem]">{c.title}</h1>
        <p className="mt-6 max-w-xl text-lg text-bone/80">{c.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={localize(lang, "/")}>{c.home}</ButtonLink>
          <ButtonLink href={localize(lang, "/listings")} tone="ghost-dark">{c.browse}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
