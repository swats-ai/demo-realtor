/*
  Propiedades en español. Mismo orden de galería que src/data/listings.ts:
  `galleryAlts[i]` es el texto alternativo de `gallery[i]`. Si cambias una
  propiedad en inglés, cambia aquí también su versión en español.
*/

export type ListingText = {
  neighborhood?: string;
  heroAlt: string;
  galleryAlts: string[];
  headline: string;
  description: string[];
  features: string[];
  amenities?: string[];
};

export const listingsEs: Record<string, ListingText> = {
  "sky-residence-on-west-avenue": {
    neighborhood: "Centro",
    heroAlt: "Sala en un piso alto, rodeada de ventanales de piso a techo sobre los edificios del centro de Austin",
    galleryAlts: [
      "Sala rodeada de ventanales de piso a techo en dos de sus lados",
      "Cocina con electrodomésticos integrados y barra de piedra",
      "Estancia en esquina abierta al comedor",
      "Recámara principal con un muro de cristal hacia la ciudad",
      "Baño principal en mármol con tina independiente",
      "El centro y Lady Bird Lake vistos desde el departamento al atardecer",
    ],
    headline: "Una esquina en el piso veintinueve, donde el cristal lo dice todo.",
    description: [
      "Este es el departamento en el centro que describe la gente cuando dice que está lista para cambiar el jardín por el skyline. Una residencia en esquina en el piso veintinueve, con ventanales de piso a techo en dos de sus lados, Lady Bird Lake al sur y el Capitolio iluminado al norte.",
      "Adentro, un solo espacio abierto reúne cocina, comedor y sala, con duela ancha de roble blanco y piedra. La cocina esconde sus electrodomésticos detrás de la carpintería para que la barra quede libre frente a la vista. Las dos recámaras están en extremos opuestos para dar silencio: la principal con baño tipo spa en mármol y vestidor, y un estudio con muros de cristal junto a la entrada que funciona como tercera recámara u oficina.",
      "Somos honestos: el centro no es uno de los ocho barrios que conocemos casa por casa. Pero sí es una de las direcciones más sencillas de Austin para vivir bien: el sendero del lago en la puerta, la música y los restaurantes a pie, y un lugar de estacionamiento del que te puedes olvidar una semana entera.",
    ],
    features: [
      "Residencia en esquina en el piso 29 con dos muros de cristal",
      "Ventanales de piso a techo hacia el lago y el Capitolio",
      "Cocina abierta con electrodomésticos integrados y barra de piedra",
      "Recámara principal con baño tipo spa en mármol y vestidor",
      "Estudio con muros de cristal junto a la entrada, listo como tercera recámara",
      "Duela ancha de roble blanco y persianas motorizadas en todo el departamento",
    ],
    amenities: [
      "Alberca en la azotea con camastros frente al skyline",
      "Gimnasio y un estudio de yoga",
      "Conserjería las 24 horas y acceso controlado",
      "Salón para residentes con cocina de servicio",
      "Suite amueblada para visitas",
      "Sala de juntas y espacio de coworking",
      "Parque para perros y spa para mascotas",
      "Dos cajones de estacionamiento con carga para auto eléctrico",
    ],
  },
  "the-terrace-on-bouldin": {
    heroAlt: "Casa moderna blanca de dos pisos con terraza techada y jardín de plantas nativas",
    galleryAlts: [
      "La fachada al atardecer",
      "Sala a doble altura con duela de roble blanco",
      "Cocina con una isla de cuarzo de tres metros",
      "Recámara principal con un muro de ventanas hacia los encinos",
      "Baño principal con tina independiente y mármol",
      "Terraza trasera techada con sala exterior",
    ],
    headline: "Cuatro recámaras, tres terrazas y el skyline visto desde la tina.",
    description: [
      "Construida en 2022 por un estudio local al que claramente le gusta la luz, la Terrace se organiza alrededor de una sala a doble altura que se abre por completo a una terraza trasera techada. Una isla de tres metros ancla la cocina, y la alacena es del tamaño de una recámara pequeña.",
      "Arriba, la suite principal ocupa toda el ala poniente: una recámara enmarcada por encinos, un vestidor con ventana y un baño donde la tina mira hacia el centro. Otras dos recámaras comparten un baño, y la cuarta funciona como oficina con su propia terraza.",
      "South Congress está a diez minutos a pie. La primaria está más cerca. Al centro se llega en ocho minutos, en un mal día.",
    ],
    features: [
      "Sala a doble altura con puertas corredizas de seis metros",
      "Duela de roble blanco en toda la casa",
      "Isla de cuarzo de tres metros y alacena amplia",
      "Tres terrazas techadas, una con cocina exterior",
      "Cochera para dos autos con cargador eléctrico",
      "Aislamiento de espuma y calentador de paso",
    ],
  },
  "lakeshore-modern": {
    heroAlt: "Casa moderna de cristal y piedra en una ladera arbolada sobre el lago",
    galleryAlts: [
      "Fachada posterior con cristal a toda altura hacia el lago",
      "Alberca infinita al anochecer",
      "Sala con un muro de chimenea en piedra caliza",
      "Cocina con carpintería de nogal oscuro y barra de piedra",
      "Suite principal con balcón privado",
      "Baño tipo spa con tina de inmersión y vista al cañón",
    ],
    headline: "Cristal, piedra caliza y treinta metros de luz de Lake Austin.",
    description: [
      "En el lado tranquilo de una caleta de Westlake, Lakeshore Modern se diseñó para fundirse con su ladera y dejar que el agua hable. Todas las habitaciones principales miran al lago a través de cristal a toda altura, y un muro de chimenea en piedra caliza recorre la sala de punta a punta.",
      "La cocina es de nogal y piedra, con una segunda cocina de servicio detrás para cocinar en serio. Las cinco recámaras, cada una con su baño, se reparten en dos alas para que invitados y familia lleven horarios distintos. La suite principal tiene balcón propio, barra de café y un baño que mira directo al cañón.",
      "Afuera, una alberca infinita bordea la terraza y un sendero privado baja a un muelle compartido. Distrito escolar Eanes; catorce minutos al centro.",
    ],
    features: [
      "Cristal a toda altura en todas las habitaciones principales",
      "Alberca infinita y terraza con vista al lago",
      "Cocina de servicio y cava",
      "Cinco recámaras con baño propio en dos alas",
      "Sendero privado a un muelle compartido",
      "Casa automatizada y planta de luz de respaldo",
    ],
  },
  "clarksville-cottage": {
    heroAlt: "Casita blanca de los años veinte con cerca de madera y jardín al frente",
    galleryAlts: [
      "La casa vista desde la calle en primavera",
      "Sala con los pisos originales de pino",
      "Cocina renovada con gabinetes de roble y tarja tipo granja",
      "Recámara con cortinas de lino y luz de mañana",
      "Solárium convertido en estudio",
    ],
    headline: "Una casita de 1926 que fue restaurada, no reemplazada.",
    description: [
      "Los últimos dueños dedicaron tres años y mucha paciencia a recuperar esta casa: los pisos de pino se pulieron en lugar de cambiarse, las ventanas originales se restauraron y la cocina se reconstruyó en roble blanco como si siempre hubiera estado ahí.",
      "Tres recámaras se alinean sobre un pasillo central; el solárium del fondo se volvió un estudio con vista a la higuera. El jardín es pequeño, cercado y absurdamente productivo.",
      "Clarksville está a cinco minutos del Capitolio y se siente como un pueblo. Está en contrato, pero seguimos recibiendo ofertas de respaldo.",
    ],
    features: [
      "Pisos originales de pino, pulidos",
      "Cocina de roble blanco con cubiertas de esteatita",
      "Ventanas originales restauradas",
      "Estudio en el solárium con vista al jardín",
      "Techo, plomería e instalación eléctrica nuevos (2023)",
      "Estudio independiente con luz y agua",
    ],
  },
  "mueller-courtyard-home": {
    heroAlt: "Casa contemporánea con porche al frente en una calle arbolada de Mueller",
    galleryAlts: [
      "Porche al frente, mirando al parque",
      "Sala abierta con plantas y vista al patio interior",
      "Cocina con isla de mármol y repisas abiertas",
      "Recámara de visitas con cabecera tejida",
      "Patio privado con alberca de inmersión",
    ],
    headline: "Un porche frente al parque, un patio al centro y el mercado a pie.",
    description: [
      "Este es el modelo de Mueller que todos piden: un porche frente a un pequeño parque, una planta baja abierta alrededor de un patio privado y tres recámaras arriba con un estudio flexible entre ellas.",
      "La cocina se renovó en 2024 con isla de mármol, repisas abiertas de roble y estufa de gas. Los paneles solares cubren casi todo el recibo de luz, y la cochera para dos autos da a un callejón tranquilo.",
      "El domingo vas a pie al mercado de productores, el lunes le das la vuelta al lago y cualquier día llegas al centro en doce minutos.",
    ],
    features: [
      "Porche al frente con vista a un parque",
      "Patio central privado",
      "Cocina renovada con isla de mármol (2024)",
      "Estudio flexible arriba, entre las recámaras",
      "Paneles solares de 6.2 kW",
      "Cochera para dos autos con acceso por callejón",
    ],
  },
  "travis-heights-bungalow": {
    heroAlt: "Bungalow azul estilo craftsman con un porche amplio en una calle en pendiente",
    galleryAlts: [
      "El bungalow desde la calle",
      "Sala con libreros empotrados y ventana de bahía",
      "Cocina verde salvia con herrajes de latón",
      "Recámara principal con un muro de madera",
      "Porche profundo al frente con columpio",
    ],
    headline: "Un bungalow de 1938 con columpio en el porche y Stacy Park al final de la calle.",
    description: [
      "Hay bungalows que se remodelaron hasta perder su carácter. Este conservó su estructura: la ventana de bahía, los muebles empotrados, el porche que recorre todo el frente de la casa. La cocina se pintó verde salvia con latón en 2022 y parece de origen.",
      "Tres recámaras, dos baños, un porche trasero con mosquitero y un terreno que baja suavemente hacia el arroyo. Stacy Park, su alberca de manantial y el sendero de Blunn Creek están al final de la cuadra.",
      "Rainey Street y el sendero del lago quedan a un paseo corto en bicicleta. Al centro, seis minutos.",
    ],
    features: [
      "Porche a todo lo ancho con columpio",
      "Muebles empotrados y ventana de bahía originales",
      "Cocina verde salvia con herrajes de latón (2022)",
      "Porche trasero con mosquitero",
      "Terreno en pendiente con árboles junto al arroyo",
      "A unos pasos de Stacy Park y la alberca Big Stacy",
    ],
  },
  "east-side-loft": {
    heroAlt: "Loft industrial con ventanales altos, ladrillo aparente y pisos de concreto",
    galleryAlts: [
      "Estancia con ventanales de casi cuatro metros",
      "Cocina abierta y comedor con pisos de concreto",
      "Recámara detrás de una división de acero y cristal",
      "Baño con azulejo blanco y regadera amplia",
      "Vista del skyline desde la terraza en la azotea",
    ],
    headline: "Ventanales de casi cuatro metros, una azotea con el skyline y East 5th en la puerta.",
    description: [
      "Departamento en esquina en el último piso de un pequeño edificio de ladrillo, con ventanales de casi cuatro metros en dos lados y pisos de concreto que se mantienen frescos en agosto. La segunda recámara está detrás de una división de acero y cristal y es una muy buena oficina.",
      "El edificio tiene ocho departamentos, una terraza compartida en la azotea con vista al centro y estacionamiento seguro para dos autos. Las cuotas de mantenimiento son bajas porque en el edificio no hay nada que necesite un comité.",
      "Café, cervecerías, galerías y la ciclovía al centro están en esta misma cuadra.",
    ],
    features: [
      "Departamento en esquina en el último piso con ventanas en dos lados",
      "Techos de casi cuatro metros y concreto pulido",
      "División de acero y cristal en la recámara",
      "Terraza compartida en la azotea con vista al skyline",
      "Dos cajones de estacionamiento asignados",
      "Cuota de mantenimiento baja, edificio de ocho departamentos",
    ],
  },
  "holly-street-project": {
    heroAlt: "Casa de dos pisos de mediados de siglo con ladrillo original y cochera techada en una calle de East Austin",
    galleryAlts: [
      "La casa desde Holly Street",
      "Sala con detalles originales de madera y ventanas grandes",
      "Cocina original, en buen estado y lista para una renovación completa",
      "Recámara de arriba con luz de mañana",
      "Jardín trasero amplio, con espacio para ampliar o reconstruir",
    ],
    headline: "Una casa sólida de dos niveles en un terreno céntrico difícil de encontrar, lista para modernizarse o empezar de cero.",
    description: [
      "La estructura es buena y el terreno es mejor. Una casa de dos pisos de 1962 que se ha mantenido pero nunca se actualizó, en un terreno profundo de East Austin a poca distancia del río. Recupérala habitación por habitación, o llévala a obra negra y construye la casa que de verdad quieres.",
      "Adentro hay tres recámaras, dos baños y una distribución que pide quitar un muro o dos. Los pisos originales de roble esperan bajo la alfombra de las recámaras, y la cocina y los baños no esconden su edad. Aquí nada es una sorpresa. Todo es una oportunidad.",
      "East Austin vive justo de esto: un terreno céntrico con espacio para crecer. Ya sea que renueves o reconstruyas, la ubicación hace el trabajo pesado. El centro está a siete minutos y el sendero del lago a una caminata corta.",
    ],
    features: [
      "Terreno profundo de 0.17 acres con espacio para ampliar o reconstruir",
      "Estructura sólida de 1962, bien mantenida y sin humedad",
      "Tres recámaras y dos baños en dos niveles",
      "Pisos originales de roble bajo la alfombra de las recámaras",
      "Acceso por callejón al fondo para estacionar o construir",
      "Siete minutos al centro, a pie al sendero del río",
    ],
  },
  "hill-country-retreat": {
    heroAlt: "Casa de rancho de piedra caliza y acero en una colina con encinos",
    galleryAlts: [
      "La casa desde el potrero de abajo",
      "Gran salón con vigas recuperadas y chimenea de piedra",
      "Cocina con gabinetes de roble blanco y campana de acero",
      "Recámara principal que se abre al porche",
      "Atardecer sobre los encinos del poniente",
      "Arroyo de manantial en el límite del terreno",
    ],
    headline: "Dos hectáreas, un arroyo de manantial y un gran salón hecho para el clima.",
    description: [
      "La casa está en lo alto del terreno para que el porche se quede con toda la vista: dos hectáreas de encinos que bajan hasta un arroyo con agua casi todo el año. Piedra caliza, acero y techo de lámina engargolada, construida en 2020 para aguantar una granizada sin inmutarse.",
      "Adentro, un gran salón con vigas recuperadas y chimenea de piedra se abre a una cocina de roble blanco. Las cuatro recámaras se dividen en un ala familiar y un ala de visitas, cada una con su porche. Un granero independiente tiene taller y un departamento tipo estudio.",
      "Pozo, captación de agua de lluvia e internet de fibra óptica. Dripping Springs está a diez minutos; el centro de Austin, a cuarenta.",
    ],
    features: [
      "5.2 acres (unas dos hectáreas) con arroyo de manantial",
      "Gran salón con vigas recuperadas y chimenea de piedra",
      "Cocina de roble blanco con cocina de servicio",
      "Porche envolvente con vista al poniente",
      "Granero con taller y departamento tipo estudio",
      "Pozo, sistema de captación de lluvia de 75,000 litros, internet de fibra",
    ],
  },
  "windsor-road-modern": {
    heroAlt: "Casa contemporánea de dos pisos en Tarrytown con entrada de listones de cedro y planta alta de cristal, iluminada al anochecer bajo encinos",
    galleryAlts: [
      "La casa desde Windsor Road al anochecer",
      "Cocina con isla en cascada, gabinetes de roble y escalera flotante",
      "Sala con tapete tejido y luz de tarde",
      "Recámara principal al fondo de la casa",
      "Baño principal con herrajes de latón y azulejo verde",
      "La alberca iluminada de noche",
    ],
    headline: "Una casa nueva que conservó los encinos viejos y diseñó todo a su alrededor.",
    description: [
      "El rancho de los años cincuenta que estuvo aquí setenta años estaba cansado, pero los dos encinos del frente no. El arquitecto empezó por los árboles, dibujó la casa alrededor de su copa y mantuvo discreta la fachada: listones de cedro en la entrada, cristal donde entra la luz.",
      "La planta baja es un solo espacio largo: una cocina con isla en cascada de tres metros y gabinetes de roble blanco, un comedor y una sala que se abre con puertas corredizas ocultas a la terraza trasera y la alberca. Una escalera flotante de roble sube a cuatro recámaras; la principal, al fondo, con baño en latón y azulejo verde y un balcón entre los árboles.",
      "Así es Tarrytown en su versión más práctica: la primaria Casis a pie, Lake Austin y Reed Park a unos minutos, y el centro a nueve minutos en una buena mañana.",
    ],
    features: [
      "Construida en 2024 en un terreno de 0.31 acres, con dos encinos históricos conservados",
      "Entrada de listones de cedro y cristal de piso a techo en ambos niveles",
      "Isla en cascada de tres metros y gabinetes de roble blanco",
      "Escalera flotante de roble bajo un tragaluz",
      "Alberca y terraza trasera techada con puertas corredizas ocultas",
      "Zona escolar de la primaria Casis",
    ],
  },
  "tarrytown-colonial": {
    heroAlt: "Casa colonial de ladrillo con persianas negras bajo encinos maduros",
    galleryAlts: [
      "La casa colonial desde Pemberton Drive",
      "Sala formal con chimenea de mármol",
      "Cocina con cubiertas de mármol y desayunador",
      "Comedor con vista al jardín",
      "Alberca y casa de alberca en el jardín trasero",
    ],
    headline: "Una colonial de 1954 bajo los encinos de Pemberton, vendida en once días.",
    description: [
      "Representamos a los vendedores de esta casa colonial de cinco recámaras, que estuvo treinta y un años en la misma familia. El encargo era sencillo: honrar la casa, encontrar a alguien que la conservara y lograrlo antes del ciclo escolar.",
      "Once días, cuatro ofertas y un precio de cierre cuatro por ciento arriba del precio de lista. Los nuevos dueños van a conservar la casa de la alberca tal como está.",
      "Si tienes una casa en Tarrytown con una historia parecida, nos gustaría escucharla.",
    ],
    features: [
      "Cinco recámaras en un terreno en esquina de 0.42 acres",
      "Chimeneas de mármol en la sala y la biblioteca",
      "Cocina con desayunador hacia el jardín",
      "Alberca y casa de alberca con baño completo",
      "Cochera para dos autos y pórtico techado",
      "Zona escolar de la primaria Casis",
    ],
  },
};
