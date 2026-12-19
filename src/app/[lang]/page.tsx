import type { Metadata } from "next";
import { HeroSliderMinimal } from "@/components/library/hero-slider-minimal";
import { EditorialSplit } from "@/components/library/editorial-split";
import { AnimatedStatsStrip } from "@/components/library/stats-strip";
import { StackingCards } from "@/components/library/stacking-cards";
import { ExpandingCards } from "@/components/library/expanding-cards";
import { SpotlightBand } from "@/components/library/spotlight-band";
import { BrickParallaxGallery } from "@/components/library/brick-parallax-gallery";
import { StepsMediaBand } from "@/components/library/steps-media-band";
import { FeaturedAsideBlog } from "@/components/library/featured-aside-blog";
import { NewsletterBand } from "@/components/library/newsletter-band";
import { ImageFormBand } from "@/components/library/image-form-band";
import { ArrowLink } from "@/components/library/ui";
import { Marquee } from "@/components/site/marquee";
import { Testimonials } from "@/components/site/testimonials";
import { ChatIcon, CompassIcon, KeyIcon } from "@/components/site/icons";
import { img } from "@/data/images";
import { getFeaturedListings, getHomeGallery, getNeighborhoods, getPosts, getTestimonials } from "@/data/localized";
import { alternates, localize, type Lang } from "@/i18n/config";
import { formatPrice } from "@/i18n/money";
import { formatDate, formatNumber, ui } from "@/i18n/ui";

const copy = {
  es: {
    heroSlide1: "La mejor vista en la mejor ciudad del mundo",
    newBuild: {
      eyebrow: "Obra nueva, Austin",
      title: "Ladrillo recién construido, cochera para dos autos y espacio para crecer.",
      text: "Una casa recién terminada en una calle tranquila de Austin, lista para su primera mañana.",
      nav: "Obra nueva",
    },
    browse: "Ver todas las propiedades",
    marquee: "Barrios en los que trabajamos",
    who: {
      eyebrow: "Quiénes somos",
      title: "Decimos que no a nueve casas para que tú puedas decir que sí a una.",
      alt: "Retrato de Marisol Reyes, corredora y fundadora, sonriendo al aire libre frente a un fondo de árboles",
      statValue: "21 años",
      statLabel: "recorriendo las calles de Austin antes de ponerle precio a una sola casa",
      team: "Conoce al equipo",
      hoods: "Nuestros barrios",
      p1: "Sabine & Oak es una inmobiliaria boutique de cuatro agentes y una muy buena cafetera, en Sabine Street, en el corazón de Austin. Somos pequeños a propósito.",
      p2: "Cada cliente trabaja con un socio, no con un jefe de equipo. Cada propiedad la recorre, la valúa y la fotografía la persona que la va a vender. Y cada comprador escucha un no de nosotros antes de escucharlo de un banco.",
    },
    numbersTitle: "En cifras",
    stats: ["casas cerradas desde 2005", "días promedio en el mercado, 2026", "precio de venta promedio frente al precio de lista", "de nuestros clientes nos recomiendan a un amigo"],
    featured: { eyebrow: "Destacadas del mes", title: "Cinco casas que compraríamos nosotros mismos.", all: "Ver todas las propiedades", cta: "Ver la casa" },
    facts: (beds: number, baths: number, sqft: string) => `${beds} recámaras, ${baths} baños, ${sqft} pies cuadrados`,
    built: (y: number) => `Construida en ${y}`,
    where: {
      eyebrow: "Dónde",
      title: "Escoge una calle. También conocemos la de al lado.",
      intro: "Los ocho barrios en los que más trabajamos, y la razón por la que la gente se queda en cada uno.",
      explore: "Explorar",
      footer: "Tres más, y todo el Hill Country, en la página de barrios.",
      all: "Todos los barrios",
    },
    watch: {
      eyebrow: "Mira",
      title: "Dos minutos sobre cómo trabajamos",
      videoTitle: "Cómo trabaja Sabine & Oak con compradores y vendedores",
      play: "Ver el video",
      cta: "Empecemos a platicar",
      text: "Sin guiones, sin presión, sin un equipo de doce personas que nunca vas a conocer. Marisol explica qué hace distinto una inmobiliaria boutique y por qué importa más en las semanas de las que nadie habla: el periodo de opción, el avalúo, el último recorrido.",
    },
    gallery: { eyebrow: "De nuestras propiedades", title: "Habitaciones que hemos tenido el privilegio de entregar.", full: "Galería completa" },
    steps: {
      eyebrow: "Cómo funciona",
      title: "Comprar con nosotros, en tres pasos sin prisas.",
      alt: "Cliente y agente revisando documentos en una mesa de madera",
      cta: "Agenda una primera plática",
      label: (n: number) => `Paso ${n}`,
      items: [
        { title: "Primero escuchamos", description: "Una hora con un café, sin casas. Lo que necesitas, lo que crees que quieres y cuál es de verdad tu presupuesto cuando los impuestos y el seguro se calculan con honestidad." },
        { title: "Visitamos con intención", description: "Seis casas, no dieciséis. Recorremos cada una antes que tú, para que la visita sea sobre cómo se siente y no sobre si el techo gotea." },
        { title: "Cerramos como se debe", description: "Estrategia de inspección, diferencias de avalúo, créditos por reparaciones y el recorrido final. La parte aburrida es donde nos ganamos nuestra comisión." },
      ],
      text: "Casi todo lo que hace un buen agente ocurre después de que te enamoras de una casa. Así se ve el proceso completo, de principio a llaves.",
    },
    testimonials: { eyebrow: "En sus palabras", title: "Clientes, sin editar." },
    journal: { eyebrow: "El blog", title: "Notas desde el terreno.", all: "Todos los artículos" },
    newsletter: {
      title: "Una carta al mes. Qué se vendió, qué no, y por qué.",
      highlight: "Sin spam de propiedades. Solo el mercado, explicado por quienes trabajan en él.",
      alt: "Retrato de Theo Lindqvist, socio de residencias de lujo y frente al lago en Sabine & Oak",
      note: "Puedes darte de baja cuando quieras. Nunca compartimos tu correo.",
      text: "Theo la escribe. Marisol la edita. Sale el primero de cada mes, y es el único correo nuestro que vas a recibir sin haberlo pedido directamente.",
    },
    form: {
      alt: "La entrada iluminada de una casa al anochecer",
      eyebrow: "Saluda",
      title: "Cuéntanos qué estás buscando.",
      intro: "O de qué te quieres desprender. En cualquier caso, te responde una persona en menos de un día hábil.",
      name: "Nombre completo",
      email: "Correo electrónico",
      phone: "Teléfono",
      interest: "Lo que busco es",
      options: ["Comprar", "Vender", "Ambas", "Solo platicar"],
      message: "Cuéntanos un poco más",
      submit: "Enviar mensaje",
    },
  },
  en: {
    heroSlide1: "The best view on the best city in the world",
    newBuild: {
      eyebrow: "New construction, Austin",
      title: "Brand-new brick, a two-car garage and room to grow.",
      text: "A freshly built home on a quiet Austin street, ready for its first morning.",
      nav: "New construction",
    },
    browse: "Browse all homes",
    marquee: "Neighborhoods we work in",
    who: {
      eyebrow: "Who we are",
      title: "We say no to nine houses so you can say yes to one.",
      alt: "Portrait of Marisol Reyes, broker and founder, smiling outdoors against a backdrop of trees",
      statValue: "21 yrs",
      statLabel: "walking Austin's streets before pricing a single one of them",
      team: "Meet the team",
      hoods: "Our neighborhoods",
      p1: "Sabine & Oak is a boutique brokerage of four agents and one very good coffee machine, on Sabine Street in the heart of Austin. We are small on purpose.",
      p2: "Every client works with a partner, not a team lead. Every listing is walked, priced and photographed by the person who will sell it. And every buyer hears the word no from us before they ever hear it from a lender.",
    },
    numbersTitle: "By the numbers",
    stats: ["homes closed since 2005", "median days on market, 2026", "average sale to list price", "of clients who send us a friend"],
    featured: { eyebrow: "Featured this month", title: "Five homes we would buy ourselves.", all: "See all homes", cta: "See the home" },
    facts: (beds: number, baths: number, sqft: string) => `${beds} bedrooms, ${baths} baths, ${sqft} square feet`,
    built: (y: number) => `Built ${y}`,
    where: {
      eyebrow: "Where",
      title: "Pick a street. We know the one next to it too.",
      intro: "Eight neighborhoods we work in most, and the reason people stay in each one.",
      explore: "Explore",
      footer: "Three more, and the whole Hill Country, on the neighborhoods page.",
      all: "All neighborhoods",
    },
    watch: {
      eyebrow: "Watch",
      title: "Two minutes on how we work",
      videoTitle: "How Sabine & Oak works with buyers and sellers",
      play: "Play the film",
      cta: "Start a conversation",
      text: "No scripts, no pressure, no twelve-person team you will never meet. Marisol explains what a boutique brokerage actually does differently, and why it matters most in the weeks nobody talks about: the option period, the appraisal, the last walk-through.",
    },
    gallery: { eyebrow: "From our listings", title: "Rooms we have had the privilege to hand over.", full: "Full gallery" },
    steps: {
      eyebrow: "How it works",
      title: "Buying with us, in three unhurried steps.",
      alt: "Client and agent reviewing documents at a wooden table",
      cta: "Book a first conversation",
      label: (n: number) => `Step ${n}`,
      items: [
        { title: "We listen first", description: "An hour over coffee, no houses. What you need, what you think you want, and what your budget really is once taxes and insurance are honest." },
        { title: "We tour with intent", description: "Six homes, not sixteen. We walk each one before you do, so the tour is about how it feels, not whether the roof leaks." },
        { title: "We close it properly", description: "Inspection strategy, appraisal gaps, repair credits and the final walk-through. The boring part is where we earn our fee." },
      ],
      text: "Most of what a good agent does happens after you fall in love with a house. Here is the shape of the whole thing, start to keys.",
    },
    testimonials: { eyebrow: "In their words", title: "Clients, unedited." },
    journal: { eyebrow: "The Journal", title: "Notes from the field.", all: "All articles" },
    newsletter: {
      title: "One letter a month. What sold, what did not, and why.",
      highlight: "No listings spam. Just the market, explained by people who work in it.",
      alt: "Portrait of Theo Lindqvist, partner for luxury and lakefront homes at Sabine & Oak",
      note: "Unsubscribe any time. We never share your address.",
      text: "Theo writes it. Marisol edits it. It goes out on the first, and it is the only email you will get from us that you did not ask for directly.",
    },
    form: {
      alt: "A lit front entrance of a house at dusk",
      eyebrow: "Say hello",
      title: "Tell us what you are looking for.",
      intro: "Or what you are letting go of. Either way, a person replies within a business day.",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      interest: "I am looking to",
      options: ["Buy", "Sell", "Both", "Just talk"],
      message: "Tell us a little more",
      submit: "Send message",
    },
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = (await params) as { lang: Lang };
  return { alternates: alternates(lang, "/") };
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = (await params) as { lang: Lang };
  const c = copy[lang];
  const t = ui[lang];
  const L = (href: string) => localize(lang, href);
  const featuredListings = getFeaturedListings(lang);
  const neighborhoods = getNeighborhoods(lang);
  const posts = getPosts(lang);
  const testimonials = getTestimonials(lang);

  const slides = [
    ...featuredListings.map((l, i) => ({
      image: l.hero,
      eyebrow: `${l.neighborhood}, ${formatPrice(l.price, lang)}`,
      // Hero slide 1 leads with a client-supplied brand line; the rest keep the listing headline.
      title: i === 0 ? c.heroSlide1 : l.headline,
      text: l.description[0].split(". ").slice(0, 1).join(". ") + ".",
      navLabel: l.name,
      href: L(`/listings/${l.slug}`),
    })),
    {
      image: "/home/hero-new-construction.jpg",
      eyebrow: c.newBuild.eyebrow,
      title: c.newBuild.title,
      text: c.newBuild.text,
      navLabel: c.newBuild.nav,
      href: L("/listings"),
    },
  ];

  return (
    <>
      <HeroSliderMinimal slides={slides} cta={{ label: c.browse, href: L("/listings") }} />

      <Marquee label={c.marquee} items={neighborhoods.map((n) => n.name)} />

      <EditorialSplit
        eyebrow={c.who.eyebrow}
        title={c.who.title}
        image="/team/marisol-reyes.webp"
        imageAlt={c.who.alt}
        imagePos="object-top"
        stat={{ value: c.who.statValue, label: c.who.statLabel }}
        ctas={[
          { label: c.who.team, href: L("/about") },
          { label: c.who.hoods, href: L("/neighborhoods"), ghost: true },
        ]}
      >
        <p>{c.who.p1}</p>
        <p>{c.who.p2}</p>
      </EditorialSplit>

      <section aria-labelledby="numbers" className="bg-paper pb-8">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <h2 id="numbers" className="sr-only">{c.numbersTitle}</h2>
          <AnimatedStatsStrip
            stats={[
              { target: 612, label: c.stats[0] },
              { target: 11, label: c.stats[1] },
              { target: 103, suffix: "%", label: c.stats[2] },
              { target: 96, suffix: "%", label: c.stats[3] },
            ]}
          />
        </div>
      </section>

      <section aria-labelledby="featured" className="bg-paper py-20 sm:py-28">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-amber-deep">{c.featured.eyebrow}</p>
              <h2 id="featured" className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
                {c.featured.title}
              </h2>
            </div>
            <ArrowLink href={L("/listings")}>{c.featured.all}</ArrowLink>
          </div>
          <StackingCards
            items={featuredListings.map((l) => ({
              pill: t.status[l.status],
              meta: l.neighborhood,
              eyebrow: formatPrice(l.price, lang),
              title: l.name,
              body: l.headline,
              facts: [
                { text: c.facts(l.beds, l.baths, formatNumber(l.sqft, lang)) },
                { text: `${l.address}${l.lot ? `, ${l.lot}` : ""}` },
                { text: c.built(l.year) },
              ],
              image: l.hero,
              alt: l.heroAlt,
              href: L(`/listings/${l.slug}`),
              cta: c.featured.cta,
            }))}
          />
        </div>
      </section>

      <ExpandingCards
        eyebrow={c.where.eyebrow}
        title={c.where.title}
        intro={c.where.intro}
        items={neighborhoods.slice(0, 5).map((n) => ({
          title: n.name,
          desc: n.hook + " " + n.vibe.join(", ") + ". " + n.commute + ".",
          href: L(`/neighborhoods#${n.slug}`),
          cta: c.where.explore,
          image: n.image,
          alt: n.alt,
        }))}
        footerText={c.where.footer}
        footerCta={{ label: c.where.all, href: L("/neighborhoods") }}
      />

      <SpotlightBand
        eyebrow={c.watch.eyebrow}
        title={c.watch.title}
        media={{
          kind: "video",
          video: { provider: "youtube", id: "aqz-KE-bpKQ" },
          poster: img.meetingTable,
          title: c.watch.videoTitle,
          label: c.watch.play,
        }}
        bgImage={img.austinSkyline}
        cta={{ label: c.watch.cta, href: L("/contact") }}
      >
        <p>{c.watch.text}</p>
      </SpotlightBand>

      <section aria-labelledby="gallery" className="bg-paper pt-20 sm:pt-28">
        <div className="mx-auto w-full max-w-[100rem] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow text-amber-deep">{c.gallery.eyebrow}</p>
              <h2 id="gallery" className="font-display mt-3 text-balance text-[2.2rem] font-medium leading-[1.05] tracking-[-0.01em] text-ink sm:text-[3rem]">
                {c.gallery.title}
              </h2>
            </div>
            <ArrowLink href={L("/gallery")}>{c.gallery.full}</ArrowLink>
          </div>
        </div>
        {/* Galería a sangre: las filas desbordan el viewport y viajan en parallax */}
        <BrickParallaxGallery photos={getHomeGallery(lang)} rows={2} className="pb-20 sm:pb-28" />
      </section>

      <StepsMediaBand
        eyebrow={c.steps.eyebrow}
        title={c.steps.title}
        image={img.signing}
        imageAlt={c.steps.alt}
        cta={{ label: c.steps.cta, href: L("/contact") }}
        steps={[
          { icon: <ChatIcon />, label: c.steps.label(1), ...c.steps.items[0] },
          { icon: <CompassIcon />, label: c.steps.label(2), ...c.steps.items[1] },
          { icon: <KeyIcon />, label: c.steps.label(3), ...c.steps.items[2] },
        ]}
      >
        <p>{c.steps.text}</p>
      </StepsMediaBand>

      <Testimonials eyebrow={c.testimonials.eyebrow} title={c.testimonials.title} items={testimonials.slice(0, 3)} />

      <FeaturedAsideBlog
        readMoreLabel={t.a11y.readMore}
        eyebrow={c.journal.eyebrow}
        title={c.journal.title}
        link={{ label: c.journal.all, href: L("/blog") }}
        featured={{
          title: posts[0].title,
          href: L(`/blog/${posts[0].slug}`),
          image: posts[0].image,
          alt: posts[0].alt,
          category: t.categories[posts[0].category],
          meta: `${formatDate(posts[0].date, lang)}, ${posts[0].readingTime}`,
          excerpt: posts[0].excerpt,
        }}
        posts={posts.slice(1, 5).map((p) => ({
          title: p.title,
          href: L(`/blog/${p.slug}`),
          image: p.image,
          alt: p.alt,
          category: t.categories[p.category],
          meta: `${formatDate(p.date, lang)}, ${p.readingTime}`,
        }))}
      />

      <NewsletterBand
        title={c.newsletter.title}
        highlight={c.newsletter.highlight}
        image="/team/theo-lindqvist.jpg"
        imageAlt={c.newsletter.alt}
        note={c.newsletter.note}
      >
        <p>{c.newsletter.text}</p>
      </NewsletterBand>

      <ImageFormBand
        image={img.frontDoor}
        imageAlt={c.form.alt}
        eyebrow={c.form.eyebrow}
        title={c.form.title}
        intro={c.form.intro}
        fields={[
          { name: "name", label: c.form.name, required: true, autoComplete: "name" },
          { name: "email", label: c.form.email, type: "email", required: true, autoComplete: "email" },
          { name: "phone", label: c.form.phone, type: "tel", autoComplete: "tel" },
          { name: "interest", label: c.form.interest, type: "select", options: c.form.options },
          { name: "message", label: c.form.message, type: "textarea", full: true },
        ]}
        submitLabel={c.form.submit}
      />
    </>
  );
}
