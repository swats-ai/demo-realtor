import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { BentoRevealGrid } from "@/components/library/bento-reveal-grid";
import { ButtonLink } from "@/components/library/ui";
import { img } from "@/data/images";
import { getListings, getNeighborhoods } from "@/data/localized";
import { alternates, localize, type Lang } from "@/i18n/config";
import { formatPriceShort } from "@/i18n/money";
import { cn } from "@/lib/cn";

const copy = {
  es: {
    metaTitle: "Barrios",
    metaDescription: "Ocho barrios de Austin que conocemos de memoria: Bouldin Creek, Travis Heights, Clarksville, Mueller, East Austin, Tarrytown, Westlake Hills y el Hill Country.",
    eyebrow: "Barrios",
    title: "Ocho lugares donde le diríamos a un amigo que viviera.",
    intro: "Austin tiene cien barrios. Trabajamos en los que podemos describir calle por calle, y te lo decimos cuando una casa está fuera de ellos.",
    heroAlt: "Una calle del centro al atardecer",
    bentoEyebrow: "De un vistazo",
    bentoTitle: "Pasa el cursor sobre un barrio. Luego baja para leer la versión larga.",
    median: "Precio mediano",
    commute: "Al centro",
    feels: "Se siente",
    commuteSplit: " al ",
    oneListing: "Ver nuestra propiedad aquí",
    manyListings: (n: number) => `Ver ${n} propiedades aquí`,
    askAbout: (name: string) => `Pregunta por ${name}`,
    walk: "Agenda un recorrido por el barrio",
  },
  en: {
    metaTitle: "Neighborhoods",
    metaDescription: "Eight Austin neighborhoods we know by heart: Bouldin Creek, Travis Heights, Clarksville, Mueller, East Austin, Tarrytown, Westlake Hills and the Hill Country.",
    eyebrow: "Neighborhoods",
    title: "Eight places we would tell a friend to live.",
    intro: "Austin has a hundred neighborhoods. We work in the ones we can describe street by street, and we say so when a house is outside them.",
    heroAlt: "A downtown street at dusk",
    bentoEyebrow: "At a glance",
    bentoTitle: "Hover a neighborhood. Then scroll for the long version.",
    median: "Median price",
    commute: "Commute",
    feels: "Feels like",
    commuteSplit: " to ",
    oneListing: "See our listing here",
    manyListings: (n: number) => `See ${n} listings here`,
    askAbout: (name: string) => `Ask about ${name}`,
    walk: "Book a neighborhood walk",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/neighborhoods">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/neighborhoods") };
}

export default async function NeighborhoodsPage({ params }: PageProps<"/[lang]/neighborhoods">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const L = (href: string) => localize(lang, href);
  const neighborhoods = getNeighborhoods(lang);
  const listings = getListings(lang);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={img.austinBridge} imageAlt={c.heroAlt} />

      <BentoRevealGrid
        eyebrow={c.bentoEyebrow}
        title={c.bentoTitle}
        columns={4}
        items={neighborhoods.map((n, i) => ({
          title: n.name,
          description: n.hook,
          tags: [formatPriceShort(n.medianPriceUsd, lang), n.commute],
          image: n.image,
          alt: n.alt,
          href: `#${n.slug}`,
          colSpan: i === 0 || i === 5 ? 2 : 1,
        }))}
      />

      {neighborhoods.map((n, i) => {
        const homes = listings.filter((l) => l.neighborhoodSlug === n.slug);
        const reverse = i % 2 === 1;
        return (
          <section
            key={n.slug}
            id={n.slug}
            aria-labelledby={`${n.slug}-title`}
            className={cn("scroll-mt-24 py-16 sm:py-24", i % 2 === 0 ? "bg-paper" : "bg-paper-2")}
          >
            <div className="mx-auto grid w-full max-w-[100rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
              <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink-2", reverse && "lg:order-last")}>
                <Image src={n.image} alt={n.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div>
                <p className="eyebrow text-amber-deep">{n.hook}</p>
                <h2 id={`${n.slug}-title`} className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
                  {n.name}
                </h2>
                <p className="mt-5 max-w-xl text-pretty text-[1.08rem] leading-relaxed text-ink-soft">{n.description}</p>
                <dl className="mt-7 grid grid-cols-2 gap-6 sm:grid-cols-3">
                  <div>
                    <dt className="text-[0.85rem] text-ink-soft">{c.median}</dt>
                    <dd className="font-display mt-1 text-[1.6rem] font-medium leading-none text-ink">{formatPriceShort(n.medianPriceUsd, lang)}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.85rem] text-ink-soft">{c.commute}</dt>
                    <dd className="font-display mt-1 text-[1.6rem] font-medium leading-none text-ink">{n.commute.split(c.commuteSplit)[0]}</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-[0.85rem] text-ink-soft">{c.feels}</dt>
                    <dd className="mt-1 text-[0.95rem] leading-snug text-ink">{n.vibe.join(", ")}</dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  {homes.length ? (
                    <ButtonLink href={L(`/listings/${homes[0].slug}`)} tone="ink">
                      {homes.length === 1 ? c.oneListing : c.manyListings(homes.length)}
                    </ButtonLink>
                  ) : (
                    <ButtonLink href={L("/contact")} tone="ink">{c.askAbout(n.name)}</ButtonLink>
                  )}
                  <Link href={L("/contact")} className="inline-flex h-11 items-center font-display font-semibold text-amber-deep underline-offset-4 hover:underline">
                    {c.walk}
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
