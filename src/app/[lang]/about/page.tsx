import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { EditorialSplit } from "@/components/library/editorial-split";
import { CrossDividerGrid } from "@/components/library/cross-divider-grid";
import { StatsStrip } from "@/components/library/stats-strip";
import { ScrollGrowShowcase } from "@/components/library/scroll-grow-showcase";
import { MediaDiptych } from "@/components/library/media-diptych";
import { ButtonLink } from "@/components/library/ui";
import { AgentCard } from "@/components/site/agent-card";
import { Testimonials } from "@/components/site/testimonials";
import { img } from "@/data/images";
import { getAgents, getTestimonials } from "@/data/localized";
import { alternates, localize, type Lang } from "@/i18n/config";
import { USD_TO_MXN } from "@/i18n/money";

/** Monto total vendido, en dólares (se muestra en pesos). */
const SOLD_USD = 1_200_000_000;

const copy = {
  es: {
    metaTitle: "Nosotros",
    metaDescription:
      "Sabine & Oak es una inmobiliaria boutique de cuatro agentes en Sabine Street, Austin. Pequeños a propósito, expertos en ocho barrios y honestos sobre el noveno.",
    hero: {
      eyebrow: "Sobre Sabine & Oak",
      title: "Pequeños a propósito. Expertos en cada calle.",
      intro: "Cuatro agentes, una oficina, veintiún años de cierres en Austin. Construimos una inmobiliaria que cabe en una sala porque ahí es donde ocurren las conversaciones de verdad.",
      alt: "Una calle bordeada de encinos maduros en el centro de Austin",
    },
    founder: {
      eyebrow: "La fundadora",
      title: "Marisol creció a tres cuadras de la oficina.",
      alt: "Retrato de Marisol Reyes, corredora y fundadora, sonriendo al aire libre frente a un fondo de árboles",
      statLabel: "cierres, y cada propiedad la recorrimos en persona primero",
      cta: "Trabaja con Marisol",
      p1: "En una calle que desde entonces ha cambiado de nombre dos veces. Obtuvo su licencia en 2005, abrió Sabine & Oak en 2012 y ha rechazado tres ofertas para vender la firma a inmobiliarias más grandes, la última durante una comida muy buena.",
      p2: "El nombre es una calle y un árbol: la oficina de Sabine Street y los encinos que dan sombra a casi todos los barrios en los que trabajamos. La lógica es sencilla. Conoce la cuadra. Respeta lo que estaba aquí primero. No te apresures.",
    },
    values: {
      eyebrow: "Cómo trabajamos",
      title: "Cuatro cosas en las que no cedemos.",
      items: [
        { title: "Un socio, de principio a llaves", body: "Trabajas con el agente que conociste, no con un coordinador que nunca viste. Esa persona valúa, enseña, negocia y contesta el mensaje de las 10 de la noche." },
        { title: "Recorremos antes de valuar", body: "Cada propiedad se recorre en persona, a las diez de la mañana, cuando la luz es honesta, antes de hablar de cualquier cifra." },
        { title: "La palabra no", body: "Si una casa no es para ti, te lo decimos antes de que hagas una oferta. Si un precio no es para el mercado, te lo decimos antes de salir a la venta." },
        { title: "Las semanas aburridas son las que más importan", body: "Periodos de opción, avalúos, créditos por reparaciones, recorridos finales. Ahí se ganan y se pierden los negocios, y ahí ponemos nuestra atención." },
      ],
    },
    team: {
      eyebrow: "El equipo",
      title: "Cuatro personas. Ocho barrios. Un solo teléfono.",
      focus: (name: string) => `Especialidades de ${name}`,
      stats: ["primer cierre", "agentes, sin asistentes", "en casas vendidas", "barrios que conocemos de memoria"],
    },
    why: {
      eyebrow: "Por qué Austin",
      title: "Una ciudad que todavía cabe bajo sus árboles.",
      lead: "Austin se duplicó mientras la veíamos. Lo que no cambió: los encinos, los manantiales, los porches y la costumbre de conocer a tus vecinos. Nosotros vendemos las casas. La ciudad se vende sola.",
      alt: "Un río que cruza un valle verde al amanecer",
      asideAlt: "Un encino solitario en un campo",
      aside: "El Treaty Oak de Baylor Street tiene unos quinientos años. Es más antiguo que la ciudad por unos cuatrocientos cincuenta.",
    },
    office: {
      eyebrow: "Un día en la oficina",
      title: "Recorre Sabine Street con nosotros.",
      videoTitle: "Dentro de la oficina de Sabine & Oak",
      play: "Ver el recorrido",
      coffeeAlt: "Café en la mesa de una cafetería junto a una ventana",
      stats: ["primer café, primer recorrido", "última visita, casi todos los días"],
      cta: "Ven a saludarnos",
      secondary: "La oficina está en el segundo piso de un edificio de los años veinte con sus ventanas originales y una cafetera que costó más que los muebles. Pasa cuando quieras. Siempre hay alguien.",
      text: "Dos salas, una mesa larga y un muro de mapas de los barrios. Ahí valuamos, ahí discutimos las ofertas y ahí se sientan los clientes cuando quieren la respuesta de verdad.",
    },
    testimonials: { eyebrow: "En sus palabras", title: "Cómo es trabajar con nosotros." },
    closing: {
      title: "Listos cuando tú lo estés. Despacio está bien.",
      text: "La mayoría de nuestros clientes habla con nosotros un año antes de mudarse. Ese primer café es gratis, y nunca es un discurso de venta.",
      book: "Agenda una primera plática",
      browse: "Ver propiedades",
    },
  },
  en: {
    metaTitle: "About",
    metaDescription:
      "Sabine & Oak is a four-agent boutique brokerage on Sabine Street in Austin. Small on purpose, fluent in eight neighborhoods, and honest about the ninth.",
    hero: {
      eyebrow: "About Sabine & Oak",
      title: "Small on purpose. Fluent in every street.",
      intro: "Four agents, one office, twenty-one years of Austin closings. We built a brokerage that fits in a room because that is where the real conversations happen.",
      alt: "A street lined with mature live oaks in Central Austin",
    },
    founder: {
      eyebrow: "The founder",
      title: "Marisol grew up three blocks from the office.",
      alt: "Portrait of Marisol Reyes, broker and founder, smiling outdoors against a backdrop of trees",
      statLabel: "closings, every one of them walked in person first",
      cta: "Work with Marisol",
      p1: "On a street that has been renamed twice since. She got her license in 2005, opened Sabine & Oak in 2012, and has turned down three offers to sell the firm to larger brokerages, the last one over a very good lunch.",
      p2: "The name is a street and a tree: the Sabine Street office, and the live oaks that shade most of the neighborhoods we work in. The logic is simple. Know the block. Respect what was here first. Do not rush.",
    },
    values: {
      eyebrow: "How we work",
      title: "Four things we will not compromise on.",
      items: [
        { title: "One partner, start to keys", body: "You work with the agent you met, not a coordinator you did not. That person prices, shows, negotiates and answers the 10pm text." },
        { title: "We walk it before we price it", body: "Every listing is walked in person, at ten in the morning when the light is honest, before a number is ever discussed." },
        { title: "The word no", body: "If a house is wrong for you, we say so before you make an offer. If a price is wrong for the market, we say so before you list." },
        { title: "The boring weeks matter most", body: "Option periods, appraisals, repair credits, walk-throughs. Deals are won and lost there, and that is where we spend our attention." },
      ],
    },
    team: {
      eyebrow: "The team",
      title: "Four people. Eight neighborhoods. One phone number.",
      focus: (name: string) => `${name} focus areas`,
      stats: ["first closing", "agents, no assistants", "in homes sold", "neighborhoods we know by heart"],
    },
    why: {
      eyebrow: "Why Austin",
      title: "A city that still fits under its trees.",
      lead: "Austin doubled while we watched. What did not change: the oaks, the springs, the porches, and the habit of knowing your neighbors. We sell the houses. The city sells itself.",
      alt: "A river running through a green valley at dawn",
      asideAlt: "A single live oak in a field",
      aside: "The Treaty Oak on Baylor Street is roughly five hundred years old. It predates the city by about four and a half of them.",
    },
    office: {
      eyebrow: "A day at the office",
      title: "Walk through Sabine Street with us.",
      videoTitle: "Inside the Sabine & Oak office",
      play: "Play the tour",
      coffeeAlt: "Coffee on a café table by a window",
      stats: ["first coffee, first walk-through", "last showing, most days"],
      cta: "Come say hello",
      secondary: "The office is on the second floor of a 1920s building with the original windows and a coffee machine that cost more than the furniture. Drop in. Someone is always there.",
      text: "Two rooms, one long table and a wall of neighborhood maps. It is where we price, where we argue about offers, and where clients sit when they want the real answer.",
    },
    testimonials: { eyebrow: "In their words", title: "What it is like to work with us." },
    closing: {
      title: "Ready when you are. Slow is fine.",
      text: "Most of our clients talk to us a year before they move. That first coffee is free, and it is never a pitch.",
      book: "Book a first conversation",
      browse: "Browse homes",
    },
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/about") };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const L = (href: string) => localize(lang, href);
  const agents = getAgents(lang);
  const billions = (SOLD_USD * USD_TO_MXN) / 1e9;
  const sold = lang === "es" ? `$${billions.toFixed(1)} mil millones` : `MX$${billions.toFixed(1)}B`;
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} intro={c.hero.intro} image={img.streetOaks} imageAlt={c.hero.alt} />

      <EditorialSplit
        eyebrow={c.founder.eyebrow}
        title={c.founder.title}
        image="/team/marisol-reyes.webp"
        imageAlt={c.founder.alt}
        imagePos="object-top"
        stat={{ value: "612", label: c.founder.statLabel }}
        ctas={[{ label: c.founder.cta, href: L("/contact") }]}
      >
        <p>{c.founder.p1}</p>
        <p>{c.founder.p2}</p>
      </EditorialSplit>

      <section aria-labelledby="values" className="bg-ink py-20 text-bone sm:py-28">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-amber-soft">{c.values.eyebrow}</p>
            <h2 id="values" className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] sm:text-[3rem]">
              {c.values.title}
            </h2>
          </div>
          <div className="mt-12">
            <CrossDividerGrid cols={4} items={c.values.items} />
          </div>
        </div>
      </section>

      <section aria-labelledby="team" className="bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow text-amber-deep">{c.team.eyebrow}</p>
            <h2 id="team" className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
              {c.team.title}
            </h2>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 xl:grid-cols-4">
            {agents.map((a) => (
              <li key={a.slug}>
                <AgentCard agent={a} lang={lang} />
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={c.team.focus(a.name)}>
                  {a.focus.map((f) => (
                    <li key={f} className="rounded-full border border-ink/15 px-3 py-1 text-[0.8rem] text-ink-soft">
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-14">
            <StatsStrip
              tone="light"
              stats={[
                { value: "2005", label: c.team.stats[0] },
                { value: "4", label: c.team.stats[1] },
                { value: sold, label: c.team.stats[2] },
                { value: "8", label: c.team.stats[3] },
              ]}
            />
          </div>
        </div>
      </section>

      <ScrollGrowShowcase
        eyebrow={c.why.eyebrow}
        title={c.why.title}
        lead={c.why.lead}
        image={img.austinRiver}
        imageAlt={c.why.alt}
        aside={{ image: img.oakTree, alt: c.why.asideAlt, text: c.why.aside }}
        logos={[{ text: "Austin Board of Realtors" }, { text: "TREC" }, { text: "Luxury Portfolio" }, { text: "Preservation Austin" }]}
      />

      <MediaDiptych
        eyebrow={c.office.eyebrow}
        title={c.office.title}
        big={{
          kind: "video",
          video: { provider: "file", src: "/video/tour.mp4", poster: img.office },
          title: c.office.videoTitle,
          label: c.office.play,
        }}
        small={{ kind: "image", src: img.coffee, alt: c.office.coffeeAlt }}
        bigPosition="top"
        stats={[
          { value: "9am", label: c.office.stats[0] },
          { value: "6pm", label: c.office.stats[1] },
        ]}
        ctas={[{ label: c.office.cta, href: L("/contact") }]}
        secondary={<p className="max-w-xl text-pretty text-[1.05rem] leading-relaxed text-bone/80">{c.office.secondary}</p>}
      >
        <p>{c.office.text}</p>
      </MediaDiptych>

      <Testimonials eyebrow={c.testimonials.eyebrow} title={c.testimonials.title} items={getTestimonials(lang)} />

      <section className="bg-paper py-20 text-center sm:py-28">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <h2 className="font-display text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
            {c.closing.title}
          </h2>
          <p className="mt-5 text-lg text-ink-soft">{c.closing.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={L("/contact")}>{c.closing.book}</ButtonLink>
            <ButtonLink href={L("/listings")} tone="ghost-light">{c.closing.browse}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
