import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { ListingsGrid } from "@/components/site/listings-grid";
import { ImageFormBand } from "@/components/library/image-form-band";
import { img } from "@/data/images";
import { getListings } from "@/data/localized";
import { alternates, type Lang } from "@/i18n/config";
import { formatPriceShort } from "@/i18n/money";

const hoods = ["Bouldin Creek", "Travis Heights", "Clarksville", "Mueller", "East Austin", "Tarrytown", "Westlake Hills", "Hill Country"];

const copy = {
  es: {
    metaTitle: "Casas en venta",
    metaDescription: "Propiedades actuales de Sabine & Oak en el centro de Austin, Westlake y el Hill Country, además de ventas recientes.",
    eyebrow: "Propiedades",
    title: "Cada casa que representamos, y algunas que acabamos de vender.",
    intro: (n: number) => `${n} casas disponibles hoy en el centro de Austin, Westlake y el Hill Country. Cada una recorrida, valuada y fotografiada por el agente que la va a vender.`,
    heroAlt: "Una casa blanca en un terreno amplio y verde bajo un gran cielo de Texas",
    form: {
      alt: "Un juego de llaves de casa sobre una mesa de madera",
      eyebrow: "¿No la encuentras?",
      title: "Dinos la calle. Te llamamos cuando salga a la venta.",
      intro: "Cerca de un tercio de nuestras ventas nunca llega al mercado público. Cuéntanos qué buscas y estaremos pendientes.",
      name: "Nombre completo",
      email: "Correo electrónico",
      hood: "Barrio",
      anywhere: "Cualquier zona céntrica",
      budget: "Presupuesto",
      under: (a: string) => `Menos de ${a}`,
      range: (a: string, b: string) => `De ${a} a ${b}`,
      over: (a: string) => `Más de ${a}`,
      message: "¿Algo más que debamos saber?",
      submit: "Avísenme",
    },
  },
  en: {
    metaTitle: "Homes for sale",
    metaDescription: "Current Sabine & Oak listings across Central Austin, Westlake and the Hill Country, plus recent sales.",
    eyebrow: "Homes",
    title: "Every home we represent, and a few we just sold.",
    intro: (n: number) => `${n} homes available today across Central Austin, Westlake and the Hill Country. Each one walked, priced and photographed by the agent who will sell it.`,
    heroAlt: "A white home on a wide green lot under a big Texas sky",
    form: {
      alt: "A set of house keys on a wooden table",
      eyebrow: "Not seeing it?",
      title: "Tell us the street. We will call when it lists.",
      intro: "Roughly a third of our sales never reach the public market. Tell us what you want and we will keep an eye out.",
      name: "Full name",
      email: "Email",
      hood: "Neighborhood",
      anywhere: "Anywhere central",
      budget: "Budget",
      under: (a: string) => `Under ${a}`,
      range: (a: string, b: string) => `${a} to ${b}`,
      over: (a: string) => `Over ${a}`,
      message: "Anything else we should know",
      submit: "Keep me posted",
    },
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/listings">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/listings") };
}

export default async function ListingsPage({ params }: PageProps<"/[lang]/listings">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const f = c.form;
  const listings = getListings(lang);
  const forSale = listings.filter((l) => l.status === "for-sale").length;
  // Rangos de presupuesto: los cortes originales en dólares, mostrados en pesos.
  const p = (usd: number) => formatPriceShort(usd, lang);
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro(forSale)} image={img.blackModern} imageAlt={c.heroAlt} compact />
      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <ListingsGrid listings={listings} lang={lang} />
        </div>
      </section>
      <ImageFormBand
        image={img.keys}
        imageAlt={f.alt}
        side="left"
        eyebrow={f.eyebrow}
        title={f.title}
        intro={f.intro}
        fields={[
          { name: "name", label: f.name, required: true, autoComplete: "name" },
          { name: "email", label: f.email, type: "email", required: true, autoComplete: "email" },
          { name: "neighborhood", label: f.hood, type: "select", options: [...hoods, f.anywhere] },
          { name: "budget", label: f.budget, type: "select", options: [f.under(p(750_000)), f.range(p(750_000), p(1_500_000)), f.range(p(1_500_000), p(3_000_000)), f.over(p(3_000_000))] },
          { name: "message", label: f.message, type: "textarea", full: true },
        ]}
        submitLabel={f.submit}
      />
    </>
  );
}
