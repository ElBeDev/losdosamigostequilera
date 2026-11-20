// Textos en español. Misma estructura que en.ts.
// PROVISIONAL (ver NEGOCIO.md §9): las notas de cata son generales por estilo,
// las recetas son las clásicas y no se publican precios, graduación ni NOM.

import type { Dict } from "./en";

export const es: Dict = {
  meta: {
    home: {
      title: "Los 2 Amigos Tequila Museum & Tasting Gallery | La Cruz de Huanacaxtle",
      description:
        "Museo del tequila y degustación guiada, atendido por una familia tequilera en La Cruz de Huanacaxtle, Riviera Nayarit. Entrada sin costo. A minutos de Bucerías, Nuevo Vallarta y Punta de Mita.",
    },
    experience: {
      title: "La experiencia del tequila | Los 2 Amigos Tequila Museum",
      description:
        "Recorrido guiado y degustación de una hora con una familia tequilera de cuarta generación: jardín de agave, horno de piedra, tahona y más de 10 tequilas para probar.",
    },
    tequilas: {
      title: "Nuestros tequilas | Los 2 Amigos Tequila Museum",
      description:
        "Atractivo, el tequila 100% agave azul de nuestra familia: Blanco, Reposado y Añejo, además de sabores de la casa, mezcal y jarabe de agave natural.",
    },
    story: {
      title: "Nuestra historia | Los 2 Amigos Tequila Museum",
      description:
        "Cuatro generaciones de tradición tequilera, compartida como antes: horno de piedra, tahona y una familia que te recibe como amigo.",
    },
    cocktails: {
      title: "Cocteles | Los 2 Amigos Tequila Museum",
      description: "Paloma, cantarito, margarita y más: cocteles con tequila fáciles de preparar en casa.",
    },
    visit: {
      title: "Visítanos | Los 2 Amigos Tequila Museum, La Cruz de Huanacaxtle",
      description:
        "Abierto todos los días de 10:00 a 17:00 en Av. La Puntilla Oriente 8, La Cruz de Huanacaxtle, Nayarit. Reserva en línea o escríbenos por WhatsApp.",
    },
  },

  nav: {
    experience: "La experiencia",
    tequilas: "Nuestros tequilas",
    story: "Nuestra historia",
    cocktails: "Cocteles",
    visit: "Visítanos",
    book: "Reservar",
    menu: "Menú",
    close: "Cerrar",
    home: "Los 2 Amigos, inicio",
    language: "Idioma",
  },

  common: {
    book: "Reserva tu degustación",
    bookShort: "Reservar",
    whatsapp: "Escríbenos por WhatsApp",
    call: "Llámanos",
    directions: "Cómo llegar",
    noFee: "Entrada sin costo",
    learnMore: "Conoce más",
    skip: "Saltar al contenido",
    waMessage: "¡Hola amigos! Quiero reservar una degustación de tequila.",
    waPickup: "¡Hola amigos! Quiero preguntar por el servicio de pick-up.",
    illustration: "Ilustración",
    recipe: "Ver receta",
    ingredients: "Ingredientes",
    method: "Preparación",
    openDaily: "Abierto todos los días",
    hoursValue: "10:00 a 17:00",
    close: "Cerrar",
    prev: "Paso anterior",
    next: "Paso siguiente",
    reviewsLabel: "reseñas",
    stars: "5 de 5 estrellas",
  },

  ageGate: {
    question: "¿Eres mayor de edad?",
    yes: "Sí",
    no: "No",
    remember: "Recordarme",
    denied: "Lo sentimos, amigo. Vuelve cuando seas mayor de edad.",
    note: "Debes tener 18 años o más para entrar a este sitio.",
  },

  home: {
    hero: {
      eyebrow: "Museo del tequila y galería de degustación · La Cruz de Huanacaxtle",
      title: ["¿Ya tienes", "un amigo", "mexicano?"],
      body: "Aquí lo encuentras. Una familia tequilera de cuarta generación te abre sus puertas para enseñarte cómo se hace el tequila de verdad, y para servirte una prueba de cada uno.",
      secondary: "Conoce la experiencia",
    },
    range: {
      title: "Nuestro tequila",
      body: "100% agave azul, hecho sin prisa y compartido por la familia que lo respalda. Unos reposan en roble, otros van directo a tu copa y algunos llevan un toque de sabor mexicano.",
      tabs: ["Tequila", "Más de la familia"],
      cta: "Conoce nuestros tequilas",
      stripLeft: "100% agave azul",
      stripRight: "La Cruz de Huanacaxtle, Nayarit",
    },
    quote: {
      eyebrow: "Familia de cuarta generación",
      title: "No solo te llevaste una botella. Te llevaste la tradición de nuestra familia.",
      body: "Somos una familia que ha vivido el tequila por cuatro generaciones. Respetamos el proceso tradicional y sus tiempos, porque eso es lo que hace al tequila distinto a cualquier otra bebida del mundo.",
      cta: "Nuestra historia",
    },
    experience: {
      title: "La experiencia",
      body: "Una hora, sin prisa y sin costo de entrada. Llegas como visitante y te vas como parte de los amigos.",
      cta: "Ver la experiencia completa",
    },
    facts: [
      { big: "5.0", label: "Calificación en Google", sub: "141 reseñas" },
      { big: "#1", label: "Museo en La Cruz", sub: "Tripadvisor" },
      { big: "4.ª", label: "Generación", sub: "Familia tequilera" },
      { big: "$0", label: "Costo de entrada", sub: "Solo trae a tus amigos" },
    ],
    cocktails: {
      title: "Cocteles y tragos",
      body: "Derecho o preparado: como más te guste tu tequila es la forma correcta. Aquí van tres para hacer en casa.",
      cta: "Ver más cocteles",
    },
    reviews: {
      title: "De nuestros amigos",
      body: "Visitantes de todo el mundo con algo en común: vinieron por una degustación y se fueron con amigos.",
      google: "Leer reseñas en Google",
      tripadvisor: "Leer reseñas en Tripadvisor",
    },
    visit: {
      title: "Ven a visitarnos",
      body: "Estamos en el corazón de La Cruz de Huanacaxtle, a minutos de Bucerías, Nuevo Vallarta y Punta de Mita.",
    },
    social: {
      title: "Síguenos",
    },
  },

  steps: [
    {
      n: "01",
      title: "Un trago de bienvenida",
      body: "Empezamos como empiezan los amigos: con un coctel de cortesía, preparado con nuestro tequila.",
      image: "group-bar",
    },
    {
      n: "02",
      title: "El jardín de agave",
      body: "Conoce de cerca el agave azul y aprende sobre la jima, el arte de cosecharlo a mano.",
      image: "agave-talk",
    },
    {
      n: "03",
      title: "Horno de piedra y tahona",
      body: "Mira cómo se hacía el tequila hace siglos: cocción lenta, rueda de piedra, tinas de madera y alambique de cobre.",
      image: "tahona",
    },
    {
      n: "04",
      title: "La degustación",
      body: "Más de 10 tequilas, del blanco al añejo y nuestros sabores de la casa, y el secreto para distinguir una buena botella de una mala.",
      image: "tasting",
    },
  ],

  products: {
    kicker: "Tequila",
    styleNote: "Notas del estilo",
    tabs: { overview: "Resumen", taste: "Perfil de sabor", how: "Cómo disfrutarlo" },
    tequila: [
      {
        id: "blanco",
        name: "Blanco",
        short: "Sin añejar y brillante. Agave cocido puro, con un final limpio y especiado.",
        overview: [
          "100% agave azul",
          "Embotellado justo después de la destilación, sin pasar por madera",
          "La expresión más pura del agave",
        ],
        taste: ["Agave cocido", "Cítricos", "Un toque de pimienta blanca"],
        how: ["Derecho, a temperatura ambiente", "En una paloma o una margarita"],
      },
      {
        id: "reposado",
        name: "Reposado",
        short: "Reposado en roble hasta volverse dorado. Suave, redondo y un poco dulce.",
        overview: [
          "100% agave azul",
          "Reposado en roble. Por norma, un reposado pasa al menos dos meses en madera",
          "El equilibrio entre el agave y la barrica",
        ],
        taste: ["Agave cocido", "Vainilla", "Caramelo suave y roble"],
        how: ["Derecho o con un hielo grande", "En un cantarito con cítricos frescos"],
      },
      {
        id: "anejo",
        name: "Añejo",
        short: "Añejado en roble para ganar profundidad y calidez. Un tequila para tomarse despacio.",
        overview: [
          "100% agave azul",
          "Añejado en roble. Por norma, un añejo pasa al menos un año en madera",
          "Color ámbar profundo, hecho para saborearse",
        ],
        taste: ["Roble tostado", "Frutos secos", "Caramelo y especias cálidas"],
        how: ["Derecho, en copa ancha", "Despacio, de sobremesa y en buena compañía"],
      },
    ],
    more: [
      {
        id: "flavors",
        kicker: "De la casa",
        name: "Sabores",
        short: "Nuestra selección de tequilas de sabores. Pruébalos todos en la galería y elige tu favorito.",
        overview: [
          "Hechos con nuestro propio tequila",
          "La selección completa se sirve durante la degustación",
          "Pregunta a tu anfitrión cuáles hay disponibles hoy",
        ],
        taste: ["Suaves", "Dulces", "Fáciles de compartir"],
        how: ["Bien fríos, de postre", "Con hielo"],
      },
      {
        id: "mezcal",
        kicker: "De la familia",
        name: "Mezcal",
        short: "El primo ahumado del tequila, también de la marca familiar.",
        overview: [
          "De la marca de la familia",
          "Lo usamos en nuestros cantaritos",
          "Pregunta por él cuando nos visites",
        ],
        taste: ["Agave tatemado", "Humo", "Tierra"],
        how: ["Derecho, a besitos", "Con rodajas de naranja"],
      },
      {
        id: "syrup",
        kicker: "Natural",
        name: "Jarabe de agave",
        short: "Jarabe de agave natural. El secreto de una mejor margarita.",
        overview: [
          "Jarabe de agave natural",
          "A la venta en la galería",
          "Un favorito para llevar junto con la botella",
        ],
        taste: ["Notas de miel", "Caramelo ligero"],
        how: ["En cocteles, en lugar de azúcar", "Sobre fruta o hot cakes"],
      },
    ],
  },

  tequilasPage: {
    heroTitle: "Nuestro tequila",
    intro: {
      title: "Agave puro. Sin atajos.",
      body: "Mientras otros aceleran el proceso, nosotros abrazamos el oficio. Atractivo, el tequila de nuestra familia, nace de agave 100% azul, seleccionado a mano y doblemente destilado. Prueba cada expresión en la galería antes de elegir la que se va a casa contigo.",
    },
    banner: { small: "La hora del tequila es", big: "la mejor hora" },
    buy: {
      title: "Dónde comprar",
      body: "Nuestro tequila se vende en la galería, en La Cruz de Huanacaxtle. Ven a probarlo primero, nosotros invitamos.",
    },
    disclaimer:
      "Las imágenes de las botellas son ilustraciones. Las notas de cata describen cada estilo en general; pregunta a tu anfitrión por los detalles de cada botella.",
  },

  experiencePage: {
    heroTitle: "La experiencia",
    intro: {
      title: "El mundo del tequila, como nunca antes",
      body: "Esto no es un tour comercial masivo. Es una familia que te enseña su oficio, un grupo pequeño a la vez. Vas a recorrer la historia y la ciencia del tequila, y después vas a probar la diferencia tú mismo.",
    },
    includedTitle: "Qué incluye",
    included: [
      "Un coctel de bienvenida, cortesía de la casa",
      "Recorrido guiado por el museo con un miembro de la familia",
      "Jardín de agave, horno de piedra, tahona, tinas de fermentación y alambique de cobre",
      "Degustación guiada de más de 10 tequilas",
      "Cómo leer una botella y reconocer un buen tequila",
      "Recorridos en español, inglés e italiano",
    ],
    practical: [
      { label: "Duración", value: "Alrededor de 1 hora" },
      { label: "Entrada", value: "Sin costo" },
      { label: "Abierto", value: "Todos los días, de 10:00 a 17:00" },
      { label: "Pick-up", value: "Disponible. Pregúntanos por WhatsApp" },
    ],
    stepsTitle: "Cuatro momentos",
    faqTitle: "Lo que conviene saber",
    faq: [
      {
        q: "¿Tiene costo la entrada?",
        a: "No. Visitar el museo es gratis. Solo pagas las botellas que decidas llevarte.",
      },
      {
        q: "¿Necesito reservar?",
        a: "Te lo recomendamos, así tenemos listo el lugar para tu grupo. Reserva en línea en un minuto o mándanos un WhatsApp.",
      },
      {
        q: "¿Cómo llego?",
        a: "Estamos en Av. La Puntilla Oriente 8, en La Cruz de Huanacaxtle. También ofrecemos servicio de pick-up en la zona: escríbenos por WhatsApp para coordinarlo.",
      },
      {
        q: "¿En qué idiomas atienden?",
        a: "Español, inglés e italiano.",
      },
      {
        q: "¿Puedo comprar tequila para llevar?",
        a: "Sí. Todo lo que pruebas está a la venta en la galería, junto con nuestro jarabe de agave natural.",
      },
      {
        q: "¿Quién puede participar en la degustación?",
        a: "El recorrido es para todos. La degustación es para mayores de 18 años.",
      },
    ],
    ctaTitle: "Aparta tu lugar",
    ctaBody: "Elige día y hora. Nosotros tenemos listas las copas.",
  },

  storyPage: {
    heroTitle: "Nuestra historia",
    intro: [
      "Los Dos Amigos es una tradición familiar de cuarta generación dedicada al tequila 100% artesanal.",
      "Abrimos nuestro museo en La Cruz de Huanacaxtle para compartir lo que la familia siempre ha sabido: el tequila es un oficio, y se disfruta mejor entre amigos.",
    ],
    statement: { small: "De nuestra familia", big: "a la tuya" },
    processTitle: "Hecho como antes",
    processBody:
      "Respetamos el proceso tradicional y sus tiempos, un legado que viene del siglo XVI. En el museo puedes ver cada paso con tus propios ojos.",
    process: [
      {
        tab: "El agave",
        title: "Todo empieza en el campo",
        body: "En México hay más de 200 especies de agave, pero el tequila sale de una sola: el azul Weber. Cada planta tarda años en madurar antes de que el jimador la coseche a mano.",
        image: "garden",
      },
      {
        tab: "El horno",
        title: "Cocción lenta en piedra",
        body: "El corazón del agave se cuece despacio en un horno de piedra. Esa paciencia convierte su almidón en el sabor dulce a agave cocido que encuentras en la copa.",
        image: "tour-vat",
      },
      {
        tab: "La tahona",
        title: "Molido con rueda de piedra",
        body: "El agave cocido se muele bajo la tahona, una gran rueda de piedra, para sacarle el jugo. Es la forma más antigua de hacer tequila, y la más noble.",
        image: "tahona-sq",
      },
      {
        tab: "El reposo",
        title: "El tiempo hace lo demás",
        body: "El jugo fermenta de forma natural en tinas de madera, se destila dos veces en cobre y luego va directo a la botella o reposa en roble hasta estar listo.",
        image: "vat",
      },
    ],
    peopleTitle: "Los amigos",
    peopleBody:
      "Te recibe la familia en persona. Miguel, Oly, Manny y Betty se turnan para contar la historia, servir la degustación y asegurarse de que nadie se vaya como un extraño.",
    people: [
      { name: "Miguel", role: "Anfitrión y narrador" },
      { name: "Oly", role: "Guía del recorrido" },
      { name: "Manny y Betty", role: "La familia" },
      { name: "Snoopy", role: "Recepcionista oficial. Él nos adoptó." },
    ],
    zoneTitle: "Stress free zone",
    zoneBody:
      "Eso dice el letrero, y va en serio. Papel picado arriba, una copa en la mano y todo el tiempo del mundo.",
  },

  cocktailsPage: {
    heroTitle: "Cocteles",
    intro: {
      title: "Cuando la vida te da limones, pide sal y tequila",
      body: "Algunos clásicos para hacer en casa con la botella que te llevaste. No hacen falta utensilios especiales.",
    },
    note: "Recetas clásicas. Cuando nos visites, pregunta a la familia por su propia versión.",
  },

  cocktails: [
    {
      id: "paloma",
      name: "Paloma",
      with: "Tequila Blanco",
      glass: "Vaso alto",
      ingredients: [
        "60 ml (2 oz) de tequila blanco",
        "15 ml (½ oz) de jugo de limón fresco",
        "Una pizca de sal de mar",
        "Refresco de toronja, para completar",
      ],
      method: "Llena un vaso alto con hielo. Agrega el tequila, el jugo de limón y la sal, completa con refresco de toronja y mezcla suavemente. Decora con una rodaja de limón.",
    },
    {
      id: "cantarito",
      name: "Cantarito",
      with: "Tequila Reposado",
      glass: "Jarrito de barro",
      ingredients: [
        "60 ml (2 oz) de tequila reposado",
        "30 ml (1 oz) de jugo de naranja fresco",
        "30 ml (1 oz) de jugo de toronja fresco",
        "15 ml (½ oz) de jugo de limón fresco",
        "Una pizca de sal",
        "Refresco de toronja, para completar",
      ],
      method: "Remoja el jarrito en agua fría unos minutos. Llénalo de hielo, agrega el tequila, los jugos y la sal, completa con refresco y mezcla. Decora con rodajas de cítricos.",
    },
    {
      id: "margarita",
      name: "Margarita de agave",
      with: "Tequila Blanco",
      glass: "Vaso corto",
      ingredients: [
        "60 ml (2 oz) de tequila blanco",
        "30 ml (1 oz) de jugo de limón fresco",
        "15 ml (½ oz) de jarabe de agave natural",
        "Sal para escarchar",
      ],
      method: "Escarcha un vaso corto con sal y llénalo de hielo. Agita el tequila, el jugo de limón y el jarabe de agave con hielo y cuela sobre el vaso.",
    },
    {
      id: "derecho",
      name: "Añejo, derecho",
      with: "Tequila Añejo",
      glass: "Copa ancha",
      ingredients: ["45 ml (1½ oz) de tequila añejo", "Nada más"],
      method: "Sírvelo solo, a temperatura ambiente. Da un primer sorbo pequeño para despertar el paladar y deja que el segundo se quede un rato. Este no se toma con prisa.",
    },
  ],

  reviews: [
    { quote: "A definite 10/10 experience, highly recommend!", name: "Erica A.", source: "Google" },
    { quote: "La mejor experiencia que he tenido.", name: "Leslie M.", source: "Google" },
    { quote: "Had great time, highly recommend and tequila is fantastic!!", name: "Jim H.", source: "Setmore" },
    { quote: "La mejor experiencia, todo delicioso.", name: "Erandi C.", source: "Tripadvisor" },
  ],

  visitPage: {
    heroTitle: "Visítanos",
    intro: {
      title: "Tu casa lejos de casa",
      body: "Nos encuentras en La Cruz de Huanacaxtle, a un paso de Bucerías y de los hoteles de la Riviera Nayarit. Ven cualquier día de la semana.",
    },
    cards: {
      address: "Dirección",
      hours: "Horario",
      hoursNote: "¿Vienes en día festivo o con un grupo grande? Confirma con nosotros por WhatsApp.",
      contact: "Contacto",
      pickup: "Servicio de pick-up",
      pickupBody: "Ofrecemos pick-up en la zona de Nuevo Vallarta y La Cruz. Escríbenos para coordinarlo.",
      pickupCta: "Preguntar por el pick-up",
    },
    nearTitle: "Estamos cerca de",
    near: ["Bucerías", "Nuevo Vallarta / Nuevo Nayarit", "Punta de Mita", "Sayulita", "Puerto Vallarta"],
    mapTitle: "Mapa: Los 2 Amigos Tequila Museum en La Cruz de Huanacaxtle",
  },

  footer: {
    tagline: "Museo del tequila y galería de degustación",
    responsibly: "Evita el exceso. Disfruta con responsabilidad.",
    adults: "Degustación para mayores de 18 años.",
    rights: "Todos los derechos reservados.",
  },
};
