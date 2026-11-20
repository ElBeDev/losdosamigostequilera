import type { MetadataRoute } from "next";
import { href, ROUTES, SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) =>
    (["en", "es"] as const).map((lang) => ({
      url: `${SITE_URL}${href(lang, route)}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
      alternates: { languages: { en: `${SITE_URL}${href("en", route)}`, es: `${SITE_URL}${href("es", route)}` } },
    })),
  );
}
