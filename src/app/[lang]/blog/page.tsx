import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { FeaturedAsideBlog } from "@/components/library/featured-aside-blog";
import { NewsletterBand } from "@/components/library/newsletter-band";
import { img } from "@/data/images";
import { getAgentBySlug, getPosts } from "@/data/localized";
import { alternates, localize, type Lang } from "@/i18n/config";
import { formatDate, ui } from "@/i18n/ui";

const copy = {
  es: {
    metaTitle: "El blog",
    metaDescription: "Notas desde el terreno: cómo leer un anuncio, cómo ponerle precio a una casa, qué cambió esta temporada en el mercado de Austin y un sábado en Bouldin Creek.",
    eyebrow: "El blog",
    title: "Lo que les decimos a los clientes con un café, por escrito.",
    intro: "Comprar, vender, el mercado y los barrios, desde las cuatro personas que trabajan en ellos todos los días. Uno o dos al mes, sin relleno.",
    heroAlt: "Un escritorio con una libreta, un café y una pila de papeles",
    latest: "Lo más reciente",
    start: "Empieza aquí.",
    every: "Todos los artículos",
    newsletter: {
      title: "Recibe el blog por correo.",
      highlight: "Una carta al mes, escrita por Theo y editada por Marisol.",
      alt: "Retrato de Theo Lindqvist, socio de residencias de lujo y frente al lago en Sabine & Oak",
      note: "Puedes darte de baja cuando quieras. Nunca compartimos tu correo.",
      text: "Qué se vendió, qué no, qué hicieron las tasas y qué creemos que viene.",
    },
  },
  en: {
    metaTitle: "The Journal",
    metaDescription: "Notes from the field: how to read a listing, how to price a home, what changed in the Austin market this season, and a Saturday in Bouldin Creek.",
    eyebrow: "The Journal",
    title: "What we tell clients over coffee, written down.",
    intro: "Buying, selling, the market and the neighborhoods, from the four people who work in them every day. One or two a month, no filler.",
    heroAlt: "A desk with a notebook, a coffee and a stack of papers",
    latest: "Latest",
    start: "Start here.",
    every: "Every article",
    newsletter: {
      title: "Get the Journal by email.",
      highlight: "One letter a month, written by Theo and edited by Marisol.",
      alt: "Portrait of Theo Lindqvist, partner for luxury and lakefront homes at Sabine & Oak",
      note: "Unsubscribe any time. We never share your address.",
      text: "What sold, what did not, what the rates did and what we think comes next.",
    },
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/blog") };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const t = ui[lang];
  const L = (href: string) => localize(lang, href);
  const posts = getPosts(lang);
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} image={img.desk} imageAlt={c.heroAlt} compact />

      <FeaturedAsideBlog
        readMoreLabel={t.a11y.readMore}
        eyebrow={c.latest}
        title={c.start}
        featured={{
          title: featured.title,
          href: L(`/blog/${featured.slug}`),
          image: featured.image,
          alt: featured.alt,
          category: t.categories[featured.category],
          meta: `${formatDate(featured.date, lang)}, ${featured.readingTime}`,
          excerpt: featured.excerpt,
        }}
        posts={rest.slice(0, 4).map((p) => ({
          title: p.title,
          href: L(`/blog/${p.slug}`),
          image: p.image,
          alt: p.alt,
          category: t.categories[p.category],
          meta: `${formatDate(p.date, lang)}, ${p.readingTime}`,
        }))}
      />

      <section aria-labelledby="all-posts" className="bg-paper-2 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <h2 id="all-posts" className="font-display text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
            {c.every}
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {posts.map((p) => {
              const author = getAgentBySlug(p.authorSlug, lang);
              return (
                <li key={p.slug}>
                  <Link href={L(`/blog/${p.slug}`)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-bone">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink-2">
                      <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[0.85rem] text-ink-soft">
                        <span className="italic text-amber-deep">{t.categories[p.category]}</span>, {formatDate(p.date, lang)}
                      </p>
                      <h3 className="font-display mt-3 text-balance text-[1.45rem] font-medium leading-[1.2] text-ink transition-colors group-hover:text-amber-deep">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{p.excerpt}</p>
                      <p className="mt-auto pt-5 text-[0.85rem] text-ink-soft">
                        {author?.name}, {p.readingTime}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <NewsletterBand
        title={c.newsletter.title}
        highlight={c.newsletter.highlight}
        image="/team/theo-lindqvist.jpg"
        imageAlt={c.newsletter.alt}
        note={c.newsletter.note}
      >
        <p>{c.newsletter.text}</p>
      </NewsletterBand>
    </>
  );
}
