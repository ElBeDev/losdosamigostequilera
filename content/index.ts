import { en, type Dict } from "./en";
import { es } from "./es";
import type { Lang } from "./site";

export type { Dict };

export function getDict(lang: Lang): Dict {
  return lang === "es" ? es : en;
}
