import type { Lang } from "@/i18n/config";
import { listings, type Listing } from "./listings";
import { neighborhoods, type Neighborhood } from "./neighborhoods";
import { posts, type Post } from "./posts";
import { agents, type Agent } from "./agents";
import { testimonials, type Testimonial } from "./testimonials";
import { galleries, type GalleryCategory, type GalleryPhoto } from "./galleries";
import { listingsEs } from "./es/listings";
import { neighborhoodsEs } from "./es/neighborhoods";
import { postsEs } from "./es/posts";
import { agentsEs, testimonialsEs } from "./es/people";
import { galleriesEs } from "./es/galleries";

/*
  Contenido en el idioma pedido. El inglés es la fuente (src/data/*.ts) y
  el español se superpone desde src/data/es/*.ts con las mismas claves
  (slug o índice). Las páginas siempre leen el contenido desde aquí.
*/

const localizeListing = (l: Listing, lang: Lang): Listing => {
  if (lang === "en") return l;
  const t = listingsEs[l.slug];
  if (!t) return l;
  return {
    ...l,
    neighborhood: t.neighborhood ?? l.neighborhood,
    heroAlt: t.heroAlt,
    gallery: l.gallery.map((g, i) => ({ ...g, alt: t.galleryAlts[i] ?? g.alt })),
    headline: t.headline,
    description: t.description,
    features: t.features,
    amenities: t.amenities ?? l.amenities,
  };
};

export const getListings = (lang: Lang) => listings.map((l) => localizeListing(l, lang));
export const getFeaturedListings = (lang: Lang) => getListings(lang).filter((l) => l.featured);
export const getListingBySlug = (slug: string, lang: Lang) => {
  const l = listings.find((x) => x.slug === slug);
  return l ? localizeListing(l, lang) : undefined;
};

const localizeNeighborhood = (n: Neighborhood, lang: Lang): Neighborhood => {
  if (lang === "en") return n;
  const t = neighborhoodsEs[n.slug];
  return t ? { ...n, ...t, name: t.name ?? n.name } : n;
};

export const getNeighborhoods = (lang: Lang) => neighborhoods.map((n) => localizeNeighborhood(n, lang));
export const getNeighborhoodBySlug = (slug: string, lang: Lang) => getNeighborhoods(lang).find((n) => n.slug === slug);

const localizePost = (p: Post, lang: Lang): Post => {
  if (lang === "en") return p;
  const t = postsEs[p.slug];
  return t ? { ...p, ...t } : p;
};

export const getPosts = (lang: Lang) => posts.map((p) => localizePost(p, lang));
export const getPostBySlug = (slug: string, lang: Lang) => {
  const p = posts.find((x) => x.slug === slug);
  return p ? localizePost(p, lang) : undefined;
};

const localizeAgent = (a: Agent, lang: Lang): Agent => {
  if (lang === "en") return a;
  const t = agentsEs[a.slug];
  return t ? { ...a, ...t } : a;
};

export const getAgents = (lang: Lang) => agents.map((a) => localizeAgent(a, lang));
export const getAgentBySlug = (slug: string, lang: Lang) => getAgents(lang).find((a) => a.slug === slug);

export const getTestimonials = (lang: Lang): Testimonial[] =>
  lang === "en" ? testimonials : testimonials.map((t, i) => ({ ...t, ...(testimonialsEs[i] ?? {}) }));

export const getGalleries = (lang: Lang): GalleryCategory[] =>
  lang === "en"
    ? galleries
    : galleries.map((g) => {
        const t = galleriesEs[g.slug];
        if (!t) return g;
        return { ...g, name: t.name, intro: t.intro, photos: g.photos.map((p, i) => ({ ...p, alt: t.alts[i] ?? p.alt })) };
      });

/** Selección para la galería de la home (mismas fotos que homeGallery, en el idioma pedido). */
export const getHomeGallery = (lang: Lang): GalleryPhoto[] => {
  const g = getGalleries(lang);
  return [
    g[0].photos[0], g[1].photos[1], g[2].photos[2], g[3].photos[0], g[0].photos[4], g[1].photos[5],
    g[3].photos[3], g[2].photos[5], g[0].photos[7], g[4].photos[0], g[1].photos[8], g[3].photos[5],
  ];
};
