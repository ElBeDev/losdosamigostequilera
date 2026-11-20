import { StoryPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("es", "story");

export default function Page() {
  return <StoryPage lang="es" />;
}
