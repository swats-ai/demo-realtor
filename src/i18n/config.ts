/*
  Idiomas del sitio. El español es el idioma principal y vive en la raíz
  (/listings); el inglés vive bajo /en (/en/listings). El proxy reescribe
  las rutas sin prefijo a /es internamente, así que las páginas siempre
  reciben `lang` por params.
*/

export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);

/** Atributo `lang` del <html> y locale de Open Graph por idioma. */
export const htmlLang: Record<Lang, string> = { es: "es-MX", en: "en-US" };
export const ogLocale: Record<Lang, string> = { es: "es_MX", en: "en_US" };

/** Quita el prefijo de idioma de una ruta: "/en/listings" -> "/listings". */
export function stripLang(pathname: string): string {
  const m = pathname.match(/^\/(es|en)(?=\/|$)/);
  if (!m) return pathname || "/";
  return pathname.slice(m[0].length) || "/";
}

/** Ruta interna en el idioma dado: "/listings" -> "/listings" (es) o "/en/listings" (en). */
export function localize(lang: Lang, href: string): string {
  if (!href.startsWith("/")) return href; // #ancla, mailto:, https://
  const base = stripLang(href);
  if (lang === defaultLang) return base;
  return base === "/" ? `/${lang}` : `/${lang}${base}`;
}

/** Metadatos de idioma (canonical + hreflang) para una ruta sin prefijo. */
export function alternates(lang: Lang, path: string) {
  return {
    canonical: localize(lang, path),
    languages: {
      "es-MX": localize("es", path),
      "en-US": localize("en", path),
      "x-default": localize("es", path),
    },
  };
}
