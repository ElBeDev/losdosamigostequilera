import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Barlow_Semi_Condensed, Krona_One } from "next/font/google";
import type { ReactNode } from "react";
import { getDict } from "@/content";
import { href, SITE, SITE_URL, type Lang, type Route } from "@/content/site";
import { ageGateScript } from "./AgeGate";

const display = Krona_One({ weight: "400", subsets: ["latin"], variable: "--font-display", display: "swap" });
const label = Barlow_Condensed({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-label", display: "swap" });
const body = Barlow_Semi_Condensed({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-body", display: "swap" });

export const viewport: Viewport = { themeColor: "#0B3644", width: "device-width", initialScale: 1, viewportFit: "cover" };

type MetaKey = keyof ReturnType<typeof getDict>["meta"];
const KEY: Record<Route, MetaKey> = { "": "home", experience: "experience", tequilas: "tequilas", story: "story", cocktails: "cocktails", visit: "visit" };

/** Metadatos de cada página, con su alterna en el otro idioma. */
export function pageMeta(lang: Lang, route: Route): Metadata {
  const m = getDict(lang).meta[KEY[route]];
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: href(lang, route),
      languages: { en: href("en", route), es: href("es", route), "x-default": href("en", route) },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: href(lang, route),
      siteName: SITE.name,
      locale: lang === "es" ? "es_MX" : "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630, type: "image/jpeg", alt: SITE.name }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: ["/og.jpg"] },
  };
}

// Datos estructurados para buscadores (negocio local / atracción turística).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["TouristAttraction", "LocalBusiness"],
  name: SITE.name,
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  telephone: SITE.phoneIntl,
  email: SITE.email,
  isAccessibleForFree: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    postalCode: SITE.address.postalCode,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: SITE.hours.opens,
    closes: SITE.hours.closes,
  },
  availableLanguage: ["es", "en", "it"],
  hasMap: SITE.maps,
  sameAs: [SITE.instagram, SITE.facebook, SITE.tripadvisor],
  potentialAction: { "@type": "ReserveAction", target: SITE.booking },
};

export function RootLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang} className={`${display.variable} ${label.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: ageGateScript }} />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
