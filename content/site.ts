// Datos duros del negocio. Fuente: NEGOCIO.md (perfiles públicos, nov 2026).
// Cambia aquí teléfono, links u horario y se actualiza todo el sitio.

export type Lang = "en" | "es";

// PENDIENTE: poner el dominio real cuando exista (o definir NEXT_PUBLIC_SITE_URL).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, "");

export const SITE = {
  name: "Los 2 Amigos Tequila Museum & Tasting Gallery",
  shortName: "Los 2 Amigos",
  houseBrand: "Atractivo Tequila",
  phoneDisplay: "322 103 0236",
  phoneIntl: "+523221030236",
  whatsapp: "https://wa.me/523221030236",
  email: "losdosamigostequila@gmail.com",
  booking: "https://losdosamigostequila.setmore.com",
  maps: "https://maps.app.goo.gl/Tc7Y36LE8ZRPTtQg9",
  mapsEmbed:
    "https://www.google.com/maps?q=Los+Dos+Amigos+Tequila+Museum,+Av.+La+Puntilla+Oriente+8,+La+Cruz+de+Huanacaxtle,+Nayarit&output=embed",
  instagram: "https://www.instagram.com/losdosamigostequilera/",
  instagramHandle: "@losdosamigostequilera",
  facebook: "https://www.facebook.com/profile.php?id=61556794781520",
  tripadvisor:
    "https://www.tripadvisor.com.mx/Attraction_Review-g1026781-d27478806-Reviews-Los_2_Amigos_Tequila_Museum_Tasting_Gallery-La_Cruz_de_Huanacaxtle_Pacific_Coas.html",
  address: {
    street: "Av. La Puntilla Oriente 8",
    postalCode: "63734",
    city: "La Cruz de Huanacaxtle",
    region: "Nayarit",
    country: "MX",
  },
  hours: { opens: "10:00", closes: "17:00" },
  rating: { value: 5.0, count: 141 },
} as const;

/** WhatsApp con mensaje prellenado. */
export function waLink(message: string) {
  return `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Registro de imágenes (public/img). Cada una existe en 1600px y en "-sm" 800px.
export const IMAGES = {
  hero: { w: 1600, h: 1200, en: "Blue agave leaves in front of the patio, strung with colorful papel picado", es: "Pencas de agave azul frente al patio decorado con papel picado" },
  patio: { w: 1600, h: 1200, en: "The museum patio with the stone tahona under papel picado", es: "El patio del museo con la tahona de piedra bajo el papel picado" },
  entrance: { w: 1280, h: 963, en: "Entrance of Los 2 Amigos with the logo painted on a white wall", es: "Entrada de Los 2 Amigos con el logo pintado en el muro blanco" },
  tahona: { w: 1600, h: 1204, en: "Visitors gathered around the tahona stone mill during the tour", es: "Visitantes alrededor de la tahona durante el recorrido" },
  bar: { w: 960, h: 1280, en: "The wooden tasting bar with agave plants in front", es: "La barra de degustación de madera con agaves al frente" },
  "agave-talk": { w: 1280, h: 733, en: "A guide explaining the blue agave to visitors in the garden", es: "Una guía explicando el agave azul a los visitantes en el jardín" },
  vat: { w: 1600, h: 900, en: "Wooden fermentation vat, copper still and a piñata under papel picado", es: "Tina de fermentación de madera, alambique de cobre y piñata bajo el papel picado" },
  tasting: { w: 1280, h: 963, en: "Guests laughing during the tasting, bottles lined up on the table", es: "Visitantes riendo durante la degustación, con las botellas en la mesa" },
  "tasting-table": { w: 1200, h: 1200, en: "The host pouring samples at the tasting table", es: "El anfitrión sirviendo muestras en la mesa de degustación" },
  bottles: { w: 1139, h: 1600, en: "Atractivo tequila bottles: blanco, reposado and añejo", es: "Botellas de tequila Atractivo: blanco, reposado y añejo" },
  anejo: { w: 896, h: 1100, en: "A bottle of Atractivo Tequila Añejo", es: "Una botella de Tequila Atractivo Añejo" },
  "group-bar": { w: 1600, h: 1200, en: "A group of friends toasting in front of the bar", es: "Un grupo de amigos brindando frente a la barra" },
  "group-patio": { w: 1200, h: 1200, en: "A big group raising their glasses at Los 2 Amigos", es: "Un grupo grande levantando sus copas en Los 2 Amigos" },
  "group-umbrella": { w: 960, h: 960, en: "Visitors smiling with their tastings in hand", es: "Visitantes sonriendo con su degustación en la mano" },
  friends: { w: 900, h: 1600, en: "Four friends toasting next to the agave plants", es: "Cuatro amigos brindando junto a los agaves" },
  garden: { w: 960, h: 1280, en: "The blue agave garden in front of the museum", es: "El jardín de agave azul frente al museo" },
  "garden-wide": { w: 960, h: 1280, en: "Visitors walking through the agave garden", es: "Visitantes caminando por el jardín de agave" },
  "tour-talk": { w: 1200, h: 1600, en: "The guide telling the story of tequila to a group", es: "El guía contando la historia del tequila a un grupo" },
  "tour-wall": { w: 1200, h: 1600, en: "The guide welcoming visitors in the agave garden", es: "El guía recibiendo a los visitantes en el jardín de agave" },
  trio: { w: 900, h: 1600, en: "Three guests toasting under a colorful sarape", es: "Tres visitantes brindando bajo un sarape de colores" },
  pipon: { w: 900, h: 1600, en: "A tour group in front of the wooden fermentation vats", es: "Un grupo frente a las tinas de fermentación de madera" },
  "tahona-barrel": { w: 900, h: 1600, en: "The tahona seen from behind an oak barrel", es: "La tahona vista desde atrás de una barrica de roble" },
  pinata: { w: 900, h: 1600, en: "A star piñata hanging over the tahona", es: "Una piñata de estrella colgando sobre la tahona" },
  courtyard: { w: 900, h: 1600, en: "Guests arriving at the museum courtyard", es: "Visitantes llegando al patio del museo" },
  sombreros: { w: 900, h: 1600, en: "A group wearing sombreros in front of the fermentation vat", es: "Un grupo con sombreros frente a la tina de fermentación" },
  "tahona-sq": { w: 1204, h: 1204, en: "The stone wheel of the tahona with visitors around", es: "La rueda de piedra de la tahona con visitantes alrededor" },
  "tour-vat": { w: 1200, h: 1200, en: "Visitors listening to the guide next to the brick pit", es: "Visitantes escuchando al guía junto al pozo de ladrillo" },
  art: { w: 1168, h: 912, en: "Los 2 Amigos logo with confetti", es: "Logo de Los 2 Amigos con confeti" },
} as const;

export type ImageName = keyof typeof IMAGES;

// Rutas. La versión en español vive bajo /es/.
export const ROUTES = ["", "experience", "tequilas", "story", "cocktails", "visit"] as const;
export type Route = (typeof ROUTES)[number];

export function href(lang: Lang, route: Route = "") {
  const base = lang === "es" ? "/es/" : "/";
  return route ? `${base}${route}/` : base;
}
