import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/site/page-hero";
import { ImageFormBand } from "@/components/library/image-form-band";
import { CrossDividerGrid } from "@/components/library/cross-divider-grid";
import { img } from "@/data/images";
import { getAgents } from "@/data/localized";
import { AgentCard } from "@/components/site/agent-card";
import { getSite } from "@/lib/site";
import { alternates, type Lang } from "@/i18n/config";

const copy = {
  es: {
    metaTitle: "Contacto",
    metaDescription: "Llama, escribe o visita la oficina de Sabine Street. Una persona te responde en menos de un día hábil.",
    hero: {
      eyebrow: "Contacto",
      title: "Empieza con un café. Decide después.",
      intro: "La mayoría de nuestros clientes habla con nosotros un año antes de mudarse. La primera plática es gratis, sin prisas y nunca es un discurso de venta.",
      alt: "Café en la mesa de una cafetería junto a una ventana",
    },
    form: {
      alt: "Una sala cálida con pisos de pino",
      eyebrow: "Escríbenos",
      title: "Cuéntanos qué estás buscando.",
      intro: "O de qué te quieres desprender. En cualquier caso, uno de nosotros cuatro te responde en menos de un día hábil.",
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      interest: "Lo que busco es",
      interestOptions: ["Comprar", "Vender", "Ambas", "Solo platicar"],
      timeline: "¿Para cuándo?",
      timelineOptions: ["Este mes", "Este año", "El próximo año", "Todavía no sé"],
      agent: "¿Prefieres a algún agente?",
      message: "Cuéntanos un poco más",
      submit: "Enviar mensaje",
    },
    visit: {
      eyebrow: "Visítanos",
      title: "Segundo piso, ventanas originales, muy buen café.",
      office: "Oficina",
      phone: "Teléfono",
      email: "Correo",
      hours: "Horario",
      sundays: "Los domingos, visitas con cita.",
      mapAlt: "Los edificios de Austin al otro lado de Lady Bird Lake al atardecer",
      map: "Abrir en Google Maps",
    },
    people: "O llama directamente a uno de nosotros.",
    faq: {
      title: "Lo que la gente pregunta antes de llamar.",
      items: [
        { title: "¿Les cobran a los compradores?", body: "Nuestra comisión como agentes del comprador se informa por escrito antes de la primera visita y casi siempre la cubre el vendedor al cierre. Sin sorpresas ni letra chiquita." },
        { title: "¿Venden fuera de sus ocho barrios?", body: "Sí, si podemos hacerlo bien. Si una casa está en un lugar que no conocemos calle por calle, te lo decimos y te recomendamos a alguien que sí lo conozca." },
        { title: "¿Qué tan rápido responden?", body: "En menos de un día hábil por correo, y normalmente en menos de una hora por mensaje en horario de oficina. El mensaje de las 10 de la noche también se contesta, más seguido de lo que admitimos." },
        { title: "¿Podemos solo platicar, sin compromiso?", body: "Así empiezan casi todas nuestras relaciones. El café corre por nuestra cuenta, y nadie te da seguimiento a menos que lo pidas." },
        { title: "¿Manejan rentas?", body: "Por regla general, no. Tenemos una lista corta de administradores de propiedades de confianza y con gusto te presentamos." },
        { title: "¿Y la reubicación?", body: "Priya dirige un área completa de reubicación: mapas de escuelas, recorridos por los barrios en video y una primera semana de presentaciones cuando llegas." },
      ],
    },
  },
  en: {
    metaTitle: "Contact",
    metaDescription: "Call, write or drop by the Sabine Street office. A person replies within one business day.",
    hero: {
      eyebrow: "Contact",
      title: "Start with coffee. Decide later.",
      intro: "Most clients talk to us a year before they move. The first conversation is free, unhurried and never a pitch.",
      alt: "Coffee on a café table by a window",
    },
    form: {
      alt: "A warm living room with pine floors",
      eyebrow: "Write to us",
      title: "Tell us what you are looking for.",
      intro: "Or what you are letting go of. Either way, one of the four of us replies within a business day.",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      interest: "I am looking to",
      interestOptions: ["Buy", "Sell", "Both", "Just talk"],
      timeline: "Timeline",
      timelineOptions: ["This month", "This year", "Next year", "No idea yet"],
      agent: "Prefer a specific agent?",
      message: "Tell us a little more",
      submit: "Send message",
    },
    visit: {
      eyebrow: "Visit",
      title: "Second floor, original windows, very good coffee.",
      office: "Office",
      phone: "Phone",
      email: "Email",
      hours: "Hours",
      sundays: "Showings by appointment on Sundays.",
      mapAlt: "Austin skyline across Lady Bird Lake at dusk",
      map: "Open in Google Maps",
    },
    people: "Or call one of us directly.",
    faq: {
      title: "Things people ask before they call.",
      items: [
        { title: "Do you charge buyers?", body: "Our buyer fee is disclosed in writing before the first tour and is most often paid from the seller's side at closing. No surprises, no fine print." },
        { title: "Will you sell outside your eight neighborhoods?", body: "Yes, if we can do it well. If a home is somewhere we do not know street by street, we will tell you and refer you to someone who does." },
        { title: "How fast do you reply?", body: "Within one business day by email, and usually within the hour by text during office hours. The 10pm text is answered too, more often than we admit." },
        { title: "Can we just talk, no commitment?", body: "That is how most of our relationships start. Coffee is on us, and nobody follows up unless you ask them to." },
        { title: "Do you handle rentals?", body: "Not as a rule. We keep a short list of property managers we trust and will introduce you." },
        { title: "What about relocation?", body: "Priya runs a full relocation practice: school maps, neighborhood walks over video, and a first week of introductions once you land." },
      ],
    },
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { title: copy[lang].metaTitle, description: copy[lang].metaDescription, alternates: alternates(lang, "/contact") };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const site = getSite(lang);
  const agents = getAgents(lang);
  return (
    <>
      <PageHero eyebrow={c.hero.eyebrow} title={c.hero.title} intro={c.hero.intro} image={img.coffee} imageAlt={c.hero.alt} compact />

      <ImageFormBand
        image={img.livingWarm}
        imageAlt={c.form.alt}
        side="left"
        eyebrow={c.form.eyebrow}
        title={c.form.title}
        intro={c.form.intro}
        fields={[
          { name: "name", label: c.form.name, required: true, autoComplete: "name" },
          { name: "email", label: c.form.email, type: "email", required: true, autoComplete: "email" },
          { name: "phone", label: c.form.phone, type: "tel", autoComplete: "tel" },
          { name: "interest", label: c.form.interest, type: "select", options: c.form.interestOptions },
          { name: "timeline", label: c.form.timeline, type: "select", options: c.form.timelineOptions },
          { name: "agent", label: c.form.agent, type: "select", options: agents.map((a) => a.name) },
          { name: "message", label: c.form.message, type: "textarea", full: true },
        ]}
        submitLabel={c.form.submit}
      />

      <section aria-labelledby="visit" className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-[100rem] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow text-amber-deep">{c.visit.eyebrow}</p>
            <h2 id="visit" className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
              {c.visit.title}
            </h2>
            <address className="mt-8 space-y-6 text-[1.05rem] not-italic leading-relaxed text-ink-soft">
              <p>
                <span className="block font-semibold text-ink">{c.visit.office}</span>
                {site.address.street}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </p>
              <p>
                <span className="block font-semibold text-ink">{c.visit.phone}</span>
                <a href={site.phoneHref} className="underline-offset-4 hover:underline">{site.phone}</a>
              </p>
              <p>
                <span className="block font-semibold text-ink">{c.visit.email}</span>
                <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">{site.email}</a>
              </p>
              <p>
                <span className="block font-semibold text-ink">{c.visit.hours}</span>
                {site.hours}. {c.visit.sundays}
              </p>
            </address>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-ink-2 lg:aspect-auto lg:min-h-[28rem]">
            <Image src={img.austinSkyline} alt={c.visit.mapAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <a
              href="https://maps.google.com/?q=1204+Sabine+St+Austin+TX+78701"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 left-6 inline-flex h-11 items-center rounded-full bg-bone px-5 font-display font-semibold text-ink transition hover:bg-amber-soft"
            >
              {c.visit.map}
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="people" className="bg-paper-2 py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <h2 id="people" className="font-display text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
            {c.people}
          </h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {agents.map((a) => (
              <li key={a.slug} className="rounded-2xl border border-ink/10 bg-bone p-5">
                <AgentCard agent={a} lang={lang} compact />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq" className="bg-paper py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <h2 id="faq" className="font-display text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
            {c.faq.title}
          </h2>
          <div className="mt-10">
            <CrossDividerGrid tone="light" cols={3} items={c.faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
