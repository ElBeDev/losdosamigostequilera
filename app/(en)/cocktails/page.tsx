import { CocktailsPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("en", "cocktails");

export default function Page() {
  return <CocktailsPage lang="en" />;
}
