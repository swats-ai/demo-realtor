import type { Metadata } from "next";
import { NeighborhoodFinder } from "@/components/site/neighborhood-finder";
import { PageHero } from "@/components/site/page-hero";
import { img } from "@/data/images";
import { getListings, getNeighborhoods } from "@/data/localized";
import { alternates, type Lang } from "@/i18n/config";

const copy = {
  es: {
    metaTitle: "Barrios",
    metaDescription: "Ocho barrios de Austin que conocemos de memoria: Bouldin Creek, Travis Heights, Clarksville, Mueller, East Austin, Tarrytown, Westlake Hills y el Hill Country.",
    eyebrow: "Barrios",
    title: "Ocho lugares donde le diríamos a un amigo que viviera.",
    intro: "Austin tiene cien barrios. Trabajamos en los que podemos describir calle por calle, y te lo decimos cuando una casa está fuera de ellos.",
    heroAlt: "Una calle del centro al atardecer",
  },
  en: {
    metaTitle: "Neighborhoods",
    metaDescription: "Eight Austin neighborhoods we know by heart: Bouldin Creek, Travis Heights, Clarksville, Mueller, East Austin, Tarrytown, Westlake Hills and the Hill Country.",
    eyebrow: "Neighborhoods",
    title: "Eight places we would tell a friend to live.",
    intro: "Austin has a hundred neighborhoods. We work in the ones we can describe street by street, and we say so when a house is outside them.",
    heroAlt: "A downtown street at dusk",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/neighborhoods">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/neighborhoods") };
}

export default async function NeighborhoodsPage({ params }: PageProps<"/[lang]/neighborhoods">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={img.austinBridge} imageAlt={c.heroAlt}>
        {/* Aire para el panel de búsqueda, que se monta sobre el borde del hero. */}
        <div aria-hidden className="h-12" />
      </PageHero>
      <NeighborhoodFinder
        lang={lang}
        neighborhoods={getNeighborhoods(lang)}
        homes={getListings(lang).flatMap((l) =>
          l.neighborhoodSlug && l.status !== "sold"
            ? [{ slug: l.slug, name: l.name, address: l.address, price: l.price, status: l.status, neighborhoodSlug: l.neighborhoodSlug }]
            : [],
        )}
      />
    </>
  );
}
