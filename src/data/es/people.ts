/* Agentes y testimonios en español (mismo orden que src/data/testimonials.ts). */

export const agentsEs: Record<string, { role: string; bio: string; focus: string[] }> = {
  "marisol-reyes": {
    role: "Corredora y fundadora",
    bio: "Marisol creció a tres cuadras de la oficina, en una calle que desde entonces ha cambiado de nombre dos veces. Veintiún años y cerca de seiscientos cierres después, sigue recorriendo cada propiedad antes de ponerle precio.",
    focus: ["Centro de Austin", "Casas históricas", "Negociación"],
  },
  "theo-lindqvist": {
    role: "Socio, residencias de lujo y frente al lago",
    bio: "Theo fue arquitecto y lee un plano como la mayoría leemos un menú. Representa a casi todos nuestros vendedores en Westlake y Lake Austin, y tiene un talento discreto para encontrar al comprador que nadie sabía que estaba buscando.",
    focus: ["Westlake", "Lake Austin", "Obra nueva"],
  },
  "priya-anand": {
    role: "Agente, primera compra y reubicación",
    bio: "Priya llegó a Austin desde Chicago con dos maletas y una hoja de cálculo. Hoy dirige nuestra área de reubicación y ha ayudado a más de doscientas familias a dar el mismo salto con mucha menos ansiedad.",
    focus: ["Reubicación", "Mueller y East Austin", "Primera compra"],
  },
  "jordan-blake": {
    role: "Agente, Hill Country y terrenos",
    bio: "Jordan pasó una década trabajando en un rancho cerca de Wimberley antes de obtener su licencia. Si quieres saber cómo se perfora un pozo, dónde se desborda un arroyo o qué cerca usan los venados, pregúntale a Jordan.",
    focus: ["Terrenos amplios", "Dripping Springs", "Wimberley"],
  },
};

export const testimonialsEs: { quote: string; detail: string }[] = [
  {
    quote: "Vimos once casas en dos fines de semana. Marisol les dijo que no a nueve antes de que nosotros pudiéramos. Cuando por fin dijo que sí, nosotros también.",
    detail: "Compraron en Travis Heights",
  },
  {
    quote: "Theo valuó nuestra casa un millón seiscientos mil pesos arriba de lo que sugirieron otros dos corredores y la vendió en nueve días. Todavía no sé cómo, y ya dejé de preguntar.",
    detail: "Vendió en Westlake Hills",
  },
  {
    quote: "Priya contestó un mensaje a las 10 de la noche sobre los límites de una zona escolar. Luego mandó un mapa. Nos mudamos desde Denver sin sentirnos nunca extraños.",
    detail: "Se mudó a Mueller",
  },
  {
    quote: "Jordan recorrió nuestras dos hectáreas bajo la lluvia para enseñarnos por dónde corre el agua. Nadie más se bajó siquiera de la camioneta.",
    detail: "Compraron cerca de Dripping Springs",
  },
  {
    quote: "Nos convencieron de no hacer la primera oferta que queríamos. Seis meses después esa casa se vendió por menos de lo que habríamos pagado. Esa es toda la reseña.",
    detail: "Compró en Bouldin Creek",
  },
  {
    quote: "Pacientes, precisos y nada vendedores. Nuestro departamento se vendió arriba del precio de lista con un plan que tomó cuarenta minutos explicar y funcionó exactamente como lo describieron.",
    detail: "Vendió en East Austin",
  },
];
