import { CocktailsPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("es", "cocktails");

export default function Page() {
  return <CocktailsPage lang="es" />;
}
