import type { Lang } from "./config";

/*
  Precios en pesos mexicanos. Los datos guardan el precio original en
  dólares y se convierten al mostrarse con un tipo de cambio fijo, tomado
  el 9 de diciembre de 2026 (promedio de tres referencias públicas del día:
  19.80, 19.82 y 19.88). Para actualizarlo basta con cambiar USD_TO_MXN.
*/
export const USD_TO_MXN = 19.82;
export const RATE_DATE = "2026-12-09";

/** Dólares a pesos, redondeado al millar más cercano (como se anuncia una propiedad). */
export const toMXN = (usd: number) => Math.round((usd * USD_TO_MXN) / 1000) * 1000;

/** Precio completo: "$27,649,000 MXN" (es) o "MX$27,649,000" (en). */
export function formatPrice(usd: number, lang: Lang): string {
  const mxn = toMXN(usd);
  if (lang === "es") {
    return `${new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(mxn)} MXN`;
  }
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "MXN", currencyDisplay: "symbol", maximumFractionDigits: 0 }).format(mxn);
}

/** Precio abreviado: "$27.7 millones" (es) o "MX$27.7M" (en). */
export function formatPriceShort(usd: number, lang: Lang): string {
  const mxn = usd * USD_TO_MXN;
  const millions = Math.round(mxn / 100_000) / 10;
  const n = millions.toLocaleString(lang === "es" ? "es-MX" : "en-US", { maximumFractionDigits: 1 });
  return lang === "es" ? `$${n} millones` : `MX$${n}M`;
}
