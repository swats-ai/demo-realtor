/* Barrios en español. Si cambias un barrio en inglés, cambia aquí también su versión. */

export type NeighborhoodText = {
  name?: string;
  hook: string;
  description: string;
  alt: string;
  vibe: string[];
  /** Siempre con la forma "N minutos al centro": el filtro de traslado lee el número inicial. */
  commute: string;
};

export const neighborhoodsEs: Record<string, NeighborhoodText> = {
  "bouldin-creek": {
    hook: "Camina a South Congress. Duerme bajo encinos centenarios.",
    description:
      "Bouldin está del lado tranquilo de South First, a diez minutos a pie de los tacos, las tiendas vintage y los murales que todos fotografían. Las calles se curvan, los terrenos son profundos y las casas modernas nuevas comparten cerca con bungalows de los años treinta que se niegan a irse.",
    alt: "Casa craftsman gris con chimenea de piedra y un porche profundo frente a un jardín amplio",
    vibe: ["Caminable", "Mucha sombra", "Bungalows y casas modernas"],
    commute: "8 minutos al centro",
  },
  "travis-heights": {
    hook: "Calles en pendiente, Stacy Park y la vista al río de regreso a casa.",
    description:
      "Travis Heights es lo que imagina la gente cuando habla del Austin de antes: colinas de verdad, un parque junto al arroyo con una alberca de manantial y casas con historia. Está a minutos del sendero del lago y de Rainey Street, y aun así por la noche se oyen los búhos.",
    alt: "Casa de madera oscura junto a un camino arbolado con el sol bajo de la mañana",
    vibe: ["Histórico", "Con colinas", "Parques y senderos"],
    commute: "6 minutos al centro",
  },
  clarksville: {
    hook: "El barrio más antiguo de Austin, y todavía su secreto mejor guardado.",
    description:
      "Un rincón de calles angostas al poniente del centro, donde las mismas familias han cuidado sus casitas por generaciones. Café en la esquina, el museo Blanton a un paseo en bicicleta y un silencio que no se encuentra en ningún otro lugar tan cerca del Capitolio.",
    alt: "Casa blanca de tejuela con porche alrededor y un jardín muy verde",
    vibe: ["Histórico", "Céntrico", "Casitas"],
    commute: "5 minutos al centro",
  },
  mueller: {
    hook: "Un barrio planeado que por fin se siente vivido.",
    description:
      "Construido sobre el antiguo aeropuerto, Mueller se diseñó alrededor de porches, pequeños parques y un lago al que le puedes dar la vuelta antes del desayuno. Cada tercera puerta es de un vecino que de verdad conoces. El mercado de productores y el museo infantil están a pie.",
    alt: "Casa moderna de dos pisos con ventanales de piso a techo iluminados al anochecer",
    vibe: ["Familiar", "Porches", "Parques y mercado"],
    commute: "12 minutos al centro",
  },
  "east-austin": {
    hook: "Donde se escribe el siguiente capítulo de la ciudad, cuadra por cuadra.",
    description:
      "Al oriente de la I-35 hay una cuadrícula de taquerías, galerías, cervecerías y estudios unidos por ciclovías. Lofts y dúplex modernos conviven con casitas de madera recién pintadas. Es la parte más viva de la ciudad, y todavía la de mejor valor cerca del centro.",
    alt: "Casa contemporánea blanca con terrazas de madera sobre una alberca larga",
    vibe: ["Creativo", "Para la bici", "Lofts y dúplex"],
    commute: "7 minutos al centro",
  },
  tarrytown: {
    hook: "La luz de Lake Austin, terrenos de herencia y la sombra de los encinos de Pemberton.",
    description:
      "Tarrytown es dinero de toda la vida que no necesita mencionarlo. Terrenos amplios, casas coloniales de ladrillo y casas modernas de estilo Hill Country bajo una copa de árboles más antigua que la ciudad, a minutos del lago, de la primaria Casis y del campo de golf Lions.",
    alt: "Casa de ladrillo y piedra con cochera doble en una calle tranquila",
    vibe: ["Consolidado", "Junto al lago", "Escuelas de primera"],
    commute: "9 minutos al centro",
  },
  "westlake-hills": {
    hook: "Vistas sobre el lago y un distrito escolar por el que la gente se muda.",
    description:
      "Del otro lado del río el terreno sube, y la vista también. Westlake es cristal, piedra caliza y vistas al cañón, con el distrito escolar Eanes como ancla. Las casas aquí son privadas, generosas y están a diez minutos del pasto de Zilker.",
    alt: "Casa blanca de dos pisos con balcón, alberca y palmeras",
    vibe: ["Vistas", "Privacidad", "Escuelas Eanes"],
    commute: "14 minutos al centro",
  },
  "hill-country": {
    name: "El Hill Country",
    hook: "Terreno, cielos oscuros y cuarenta minutos de regreso a la ciudad.",
    description:
      "Dripping Springs, Wimberley y los caminos rurales que los unen. Arroyos de piedra caliza, encinos que se abrazan entre tres personas y suficiente tierra para un huerto, un caballo o simplemente el silencio. Ya llegó el internet de fibra óptica, así que la oficina viene contigo.",
    alt: "Colinas verdes alrededor de un círculo de piedras bajo un cielo de atardecer",
    vibe: ["Terrenos amplios", "Cielos oscuros", "Arroyos y encinos"],
    commute: "40 minutos al centro",
  },
};
