import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostToc, type TocItem } from "@/components/site/post-toc";
import { ShareBar } from "@/components/site/share-bar";
import { PostBody } from "@/components/site/post-body";
import { AgentCard } from "@/components/site/agent-card";
import { posts } from "@/data/posts";
import { getAgentBySlug, getPostBySlug, getPosts } from "@/data/localized";
import { site } from "@/lib/site";
import { alternates, localize, locales, type Lang } from "@/i18n/config";
import { formatDate, ui } from "@/i18n/ui";

const copy = {
  es: { journal: "El blog", writtenBy: "Escrito por", keepReading: "Sigue leyendo" },
  en: { journal: "The Journal", writtenBy: "Written by", keepReading: "Keep reading" },
};

export function generateStaticParams() {
  return locales.flatMap((lang) => posts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const p = getPostBySlug(slug, lang);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { type: "article", images: [{ url: p.image }], publishedTime: p.date },
    alternates: alternates(lang, `/blog/${p.slug}`),
  };
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = (await params) as { lang: Lang; slug: string };
  const post = getPostBySlug(slug, lang);
  if (!post) notFound();
  const c = copy[lang];
  const t = ui[lang];
  const L = (href: string) => localize(lang, href);
  const author = getAgentBySlug(post.authorSlug, lang)!;
  const toc: TocItem[] = post.blocks
    .filter((b): b is Extract<typeof b, { type: "h2" | "h3" }> => b.type === "h2" || b.type === "h3")
    .map((b) => ({ id: b.id, text: b.text, level: b.type === "h2" ? 2 : 3 }));
  const url = `${site.url}${L(`/blog/${post.slug}`)}`;
  const related = getPosts(lang).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      {/* Cabecera */}
      <header className="relative flex min-h-[70vh] items-end overflow-hidden bg-ink text-bone">
        <Image src={post.image} alt={post.alt} fill priority sizes="100vw" className="object-cover opacity-50" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[100rem] px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
          <nav aria-label={lang === "es" ? "Ruta de navegación" : "Breadcrumb"} className="text-[0.9rem] text-bone/70">
            <ol className="flex flex-wrap gap-2">
              <li><Link href={L("/blog")} className="hover:text-bone">{c.journal}</Link></li>
              <li aria-hidden>/</li>
              <li><span className="italic text-amber-soft">{t.categories[post.category]}</span></li>
            </ol>
          </nav>
          <h1 className="font-display mt-6 max-w-4xl text-balance text-[2.4rem] font-medium leading-[1.04] tracking-[-0.015em] sm:text-[3.4rem] lg:text-[4.4rem]">
            {post.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/85 sm:text-xl">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative size-12 overflow-hidden rounded-full bg-ink-2">
              <Image src={author.image} alt="" fill sizes="3rem" className="object-cover" />
            </span>
            <p className="text-[0.95rem] leading-tight">
              <span className="block font-semibold">{author.name}</span>
              <span className="text-bone/70">
                {formatDate(post.date, lang)}, {post.readingTime}
              </span>
            </p>
          </div>
        </div>
      </header>

      {/* Dos columnas: índice sticky + share a la izquierda, cuerpo a la derecha */}
      <div className="bg-paper py-12 sm:py-20">
        <div className="mx-auto grid w-full max-w-[100rem] gap-12 px-5 sm:px-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-20 xl:grid-cols-[19rem_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <PostToc items={toc} />
            <div className="mt-8 border-t border-ink/10 pt-6">
              <ShareBar url={url} title={post.title} />
            </div>
          </aside>

          <div className="min-w-0 max-w-3xl">
            <PostBody blocks={post.blocks} />

            <div className="mt-16 rounded-2xl border border-ink/10 bg-bone p-6 sm:p-8">
              <p className="eyebrow text-amber-deep">{c.writtenBy}</p>
              <div className="mt-4">
                <AgentCard agent={author} lang={lang} compact />
              </div>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">{author.bio}</p>
            </div>

            <div className="mt-10 lg:hidden">
              <ShareBar url={url} title={post.title} />
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="keep-reading" className="bg-paper-2 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <h2 id="keep-reading" className="font-display text-balance text-[2rem] font-medium leading-[1.05] text-ink sm:text-[2.6rem]">
            {c.keepReading}
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={L(`/blog/${p.slug}`)} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-ink-2">
                    <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <p className="mt-4 text-[0.85rem] text-ink-soft">
                    <span className="italic text-amber-deep">{t.categories[p.category]}</span>, {p.readingTime}
                  </p>
                  <h3 className="font-display mt-2 text-balance text-[1.4rem] font-medium leading-[1.2] text-ink transition-colors group-hover:text-amber-deep">
                    {p.title}
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
