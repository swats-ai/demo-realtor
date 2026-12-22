"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { ButtonLink } from "@/components/library/ui";
import type { Listing } from "@/data/listings";
import { traits, type Neighborhood, type Trait } from "@/data/neighborhoods";
import { localize, type Lang } from "@/i18n/config";
import { formatPriceShort, toMXN } from "@/i18n/money";
import { ui } from "@/i18n/ui";
import { cn } from "@/lib/cn";

export type HoodHome = Pick<Listing, "slug" | "name" | "address" | "price" | "status"> & { neighborhoodSlug: string };

type Filters = {
  query: string;
  traits: Trait[];
  price: "any" | "low" | "mid" | "high";
  commute: "any" | "10" | "15";
  forSale: boolean;
};
type Sort = "ours" | "price-asc" | "price-desc" | "commute";

const noFilters: Filters = { query: "", traits: [], price: "any", commute: "any", forSale: false };

/** Minúsculas y sin acentos: "alberca" encuentra "Alberca" y "arbol" encuentra "árbol". */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const minutes = (n: Neighborhood) => Number.parseInt(n.commute, 10);

const inPriceBand = (usd: number, band: Filters["price"]) => {
  const mxn = toMXN(usd);
  if (band === "low") return mxn < 20_000_000;
  if (band === "mid") return mxn >= 20_000_000 && mxn <= 40_000_000;
  if (band === "high") return mxn > 40_000_000;
  return true;
};

/**
 * NeighborhoodFinder: buscador de barrios. Panel con búsqueda, rasgos,
 * precio, traslado y orden, y una tarjeta completa por barrio. Cada tarjeta
 * conserva su ancla (#slug), a la que enlazan el footer, la home y las
 * propiedades; si un filtro la oculta, seguir el enlace quita los filtros.
 */
export function NeighborhoodFinder({ neighborhoods, homes, lang }: { neighborhoods: Neighborhood[]; homes: HoodHome[]; lang: Lang }) {
  const t = ui[lang].hoods;
  const [filters, setFilters] = useState<Filters>(noFilters);
  const [sort, setSort] = useState<Sort>("ours");
  const set = (patch: Partial<Filters>) => setFilters((f) => ({ ...f, ...patch }));

  const all = useMemo(
    () =>
      neighborhoods.map((hood) => {
        const own = homes.filter((h) => h.neighborhoodSlug === hood.slug);
        const text = fold(
          [hood.name, hood.hook, hood.description, ...hood.vibe, ...hood.traits.map((x) => t.traits[x]), ...own.flatMap((h) => [h.name, h.address])].join(" "),
        );
        return { hood, homes: own, text };
      }),
    [neighborhoods, homes, t],
  );

  const shown = useMemo(() => {
    const words = fold(filters.query).split(/\s+/).filter(Boolean);
    const out = all.filter(
      ({ hood, homes: own, text }) =>
        words.every((w) => text.includes(w)) &&
        filters.traits.every((x) => hood.traits.includes(x)) &&
        inPriceBand(hood.medianPriceUsd, filters.price) &&
        (filters.commute === "any" || minutes(hood) <= Number(filters.commute)) &&
        (!filters.forSale || own.some((h) => h.status === "for-sale")),
    );
    if (sort === "price-asc") out.sort((a, b) => a.hood.medianPriceUsd - b.hood.medianPriceUsd);
    if (sort === "price-desc") out.sort((a, b) => b.hood.medianPriceUsd - a.hood.medianPriceUsd);
    if (sort === "commute") out.sort((a, b) => minutes(a.hood) - minutes(b.hood));
    return out;
  }, [all, filters, sort]);

  const filtering =
    filters.query.trim() !== "" || filters.traits.length > 0 || filters.price !== "any" || filters.commute !== "any" || filters.forSale;

  // Un enlace a #barrio debe funcionar aunque un filtro lo esconda: se quitan
  // los filtros antes de que el router busque el ancla.
  useEffect(() => {
    const reveal = (hash: string) => {
      const slug = decodeURIComponent(hash.slice(1));
      if (neighborhoods.some((n) => n.slug === slug) && !document.getElementById(slug)) {
        flushSync(() => setFilters(noFilters));
        return document.getElementById(slug);
      }
      return null;
    };
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href*='#']") : null;
      if (a && a.pathname === window.location.pathname) reveal(a.hash);
    };
    const onHash = () => reveal(window.location.hash)?.scrollIntoView();
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, [neighborhoods]);

  const toggleTrait = (x: Trait) =>
    set({ traits: filters.traits.includes(x) ? filters.traits.filter((y) => y !== x) : [...filters.traits, x] });

  const pill = (active: boolean) =>
    cn(
      "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[0.92rem] font-medium transition",
      active ? "border-ink bg-ink text-bone" : "border-ink/20 bg-transparent text-ink hover:border-ink/50",
    );

  return (
    <section className="bg-paper pb-20 sm:pb-28">
      <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
        <form
          role="search"
          aria-label={t.searchLabel}
          onSubmit={(e) => e.preventDefault()}
          className="relative z-10 -mt-14 rounded-[2rem] border border-ink/10 bg-bone p-5 shadow-card sm:p-8"
        >
          <div className="grid gap-x-6 gap-y-5 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
            <div>
              <label htmlFor="hood-search" className="text-[0.85rem] text-ink-soft">{t.searchLabel}</label>
              <div className="relative mt-1.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden className="pointer-events-none absolute left-0 top-1/2 size-6 -translate-y-1/2 text-amber-deep">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m15.5 15.5 5 5" />
                </svg>
                <input
                  id="hood-search"
                  type="text"
                  inputMode="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  value={filters.query}
                  onChange={(e) => set({ query: e.target.value })}
                  placeholder={t.searchPlaceholder}
                  className="font-display h-11 w-full border-b border-ink/25 bg-transparent pl-9 pr-12 text-[1.15rem] text-ink placeholder:text-ink-soft sm:text-[1.45rem]"
                />
                {filters.query ? (
                  <button
                    type="button"
                    aria-label={t.clearSearch}
                    onClick={() => {
                      set({ query: "" });
                      document.getElementById("hood-search")?.focus();
                    }}
                    className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-ink-soft hover:text-ink"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden className="size-5">
                      <path d="m6 6 12 12M18 6 6 18" />
                    </svg>
                  </button>
                ) : null}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Select label={t.price} value={filters.price} options={t.prices} onChange={(price) => set({ price })} />
              <Select label={t.commute} value={filters.commute} options={t.commutes} order={["any", "10", "15"]} onChange={(commute) => set({ commute })} />
              <Select label={t.sort} value={sort} options={t.sorts} onChange={setSort} />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.traitsLabel}>
            {traits.map((x) => (
              <button key={x} type="button" aria-pressed={filters.traits.includes(x)} onClick={() => toggleTrait(x)} className={pill(filters.traits.includes(x))}>
                {t.traits[x]}
              </button>
            ))}
            <button type="button" aria-pressed={filters.forSale} onClick={() => set({ forSale: !filters.forSale })} className={pill(filters.forSale)}>
              <span aria-hidden className={cn("size-2 rounded-full", filters.forSale ? "bg-amber-soft" : "bg-amber")} />
              {t.forSale}
            </button>
          </div>
        </form>

        <div className="mt-10 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
          <p aria-live="polite" className="font-display text-[1.5rem] font-medium text-ink">
            {t.showing(shown.length, all.length)}
          </p>
          {filtering ? (
            <button type="button" onClick={() => setFilters(noFilters)} className="h-11 cursor-pointer font-display font-semibold text-amber-deep underline-offset-4 hover:underline">
              {t.clear}
            </button>
          ) : null}
        </div>

        {shown.length ? (
          <ul className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {shown.map(({ hood, homes: own }) => (
              <li key={hood.slug} id={hood.slug} className="animate-fade-up scroll-mt-28">
                <HoodCard hood={hood} homes={own} lang={lang} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-[2rem] border border-dashed border-ink/25 px-6 py-16 text-center">
            <p className="font-display text-balance text-[1.8rem] font-medium leading-tight">{t.emptyTitle}</p>
            <p className="mx-auto mt-3 max-w-md text-pretty text-ink-soft">{t.emptyText}</p>
            <ButtonLink href={localize(lang, "/contact")} tone="ink" className="mt-7">{t.emptyCta}</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}

function Select<V extends string>({
  label,
  value,
  options,
  order,
  onChange,
}: {
  label: string;
  value: V;
  options: Record<V, string>;
  /** Necesario si las claves son numéricas: JS las pone primero. */
  order?: V[];
  onChange: (v: V) => void;
}) {
  return (
    <label className="block text-[0.85rem] text-ink-soft">
      {label}
      <span className="relative mt-1.5 block">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as V)}
          className="h-11 w-full cursor-pointer appearance-none rounded-full border border-ink/20 bg-bone pl-4 pr-10 text-[0.95rem] font-medium text-ink hover:border-ink/50"
        >
          {(order ?? (Object.keys(options) as V[])).map((v) => (
            <option key={v} value={v}>{options[v]}</option>
          ))}
        </select>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </label>
  );
}

function HoodCard({ hood, homes, lang }: { hood: Neighborhood; homes: HoodHome[]; lang: Lang }) {
  const t = ui[lang].hoods;
  const status = ui[lang].status;
  const contact = localize(lang, "/contact");
  return (
    <article aria-labelledby={`${hood.slug}-title`} className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-bone">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-2 sm:aspect-[16/9]">
        <Image src={hood.image} alt={hood.alt} fill sizes="(min-width: 1600px) 760px, (min-width: 1024px) 50vw, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-bone sm:p-8">
          <h2 id={`${hood.slug}-title`} className="font-display text-[2.2rem] font-medium leading-none tracking-[-0.01em] sm:text-[2.8rem]">
            {hood.name}
          </h2>
          <p className="eyebrow mt-3 max-w-lg text-pretty leading-snug text-bone">{hood.hook}</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <dt className="text-[0.85rem] text-ink-soft">{t.price}</dt>
            <dd className="font-display mt-1 text-[1.6rem] font-medium leading-none text-ink">{formatPriceShort(hood.medianPriceUsd, lang)}</dd>
          </div>
          <div>
            <dt className="text-[0.85rem] text-ink-soft">{t.commute}</dt>
            <dd className="font-display mt-1 text-[1.6rem] font-medium leading-none text-ink">{t.minutes(minutes(hood))}</dd>
          </div>
        </dl>
        <p className="mt-6 text-pretty text-[1.05rem] leading-relaxed text-ink-soft">{hood.description}</p>
        <p className="mb-7 mt-4 text-[0.95rem] font-medium text-ink">{hood.vibe.join(", ")}</p>

        <div className="mt-auto border-t border-ink/10 pt-5">
          {homes.length ? (
            <>
              <h3 className="text-[0.85rem] text-ink-soft">{t.homes}</h3>
              <ul className="mt-1">
                {homes.map((h) => (
                  <li key={h.slug}>
                    <Link href={localize(lang, `/listings/${h.slug}`)} className="group flex min-h-11 flex-wrap items-baseline justify-between gap-x-4 py-2">
                      <span className="font-semibold text-ink underline-offset-4 group-hover:text-amber-deep group-hover:underline">{h.name}</span>
                      <span className="text-[0.95rem] text-ink-soft">
                        {status[h.status]}, {formatPriceShort(h.price, lang)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-[0.95rem] text-ink-soft">{t.noHomes}</p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ButtonLink href={contact} tone="ink">{t.askAbout(hood.name)}</ButtonLink>
            <Link href={contact} className="inline-flex h-11 items-center font-display font-semibold text-amber-deep underline-offset-4 hover:underline">
              {t.walk}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
