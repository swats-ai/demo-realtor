import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { BrickParallaxGallery } from "@/components/library/brick-parallax-gallery";
import { MasonryGallery } from "@/components/library/masonry-gallery";
import { img } from "@/data/images";
import { getGalleries } from "@/data/localized";
import { alternates, type Lang } from "@/i18n/config";
import { cn } from "@/lib/cn";

const copy = {
  es: {
    metaTitle: "Galería",
    metaDescription: "Fachadas, espacios para vivir, cocinas, porches y la ciudad misma. Fotografías de propiedades de Sabine & Oak, todas para ver en pantalla completa.",
    eyebrow: "Galería",
    title: "Cincuenta habitaciones, diez porches y un río.",
    intro: "Fotografías de casas que hemos vendido, tomadas a las diez de la mañana, cuando la luz dice la verdad. Haz clic en cualquier foto para verla en pantalla completa.",
    heroAlt: "Una sala luminosa con ventanales altos",
    sections: "Secciones de la galería",
    count: (n: number) => `${n} fotos`,
  },
  en: {
    metaTitle: "Gallery",
    metaDescription: "Exteriors, living spaces, kitchens, porches and the city itself. Photographs from Sabine & Oak listings, all clickable to full screen.",
    eyebrow: "Gallery",
    title: "Fifty rooms, ten porches and one river.",
    intro: "Photographs from homes we have listed, shot at ten in the morning when the light tells the truth. Click any photo to see it full screen.",
    heroAlt: "A bright living room with tall windows",
    sections: "Gallery sections",
    count: (n: number) => `${n} photos`,
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/gallery") };
}

export default async function GalleryPage({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const galleries = getGalleries(lang);
  const brick = galleries.flatMap((g) => g.photos.slice(0, 3)).map((p) => ({ src: p.src, alt: p.alt }));
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={img.livingHigh} imageAlt={c.heroAlt} compact>
        <nav aria-label={c.sections} className="mt-8 flex flex-wrap gap-2">
          {galleries.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="inline-flex h-10 items-center rounded-full border border-bone/35 px-4 text-[0.9rem] text-bone transition hover:bg-bone hover:text-ink">
              {g.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <BrickParallaxGallery photos={brick} rows={2} />

      {galleries.map((g, i) => (
        <section key={g.slug} id={g.slug} aria-labelledby={`${g.slug}-title`} className={cn("scroll-mt-24 py-16 sm:py-24", i % 2 === 0 ? "bg-paper" : "bg-paper-2")}>
          <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 id={`${g.slug}-title`} className="font-display text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
                  {g.name}
                </h2>
                <p className="mt-3 text-lg text-ink-soft">{g.intro}</p>
              </div>
              <p className="text-[0.95rem] text-ink-soft">{c.count(g.photos.length)}</p>
            </div>
            <MasonryGallery photos={g.photos} />
          </div>
        </section>
      ))}
    </>
  );
}
