import { TequilasPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("es", "tequilas");

export default function Page() {
  return <TequilasPage lang="es" />;
}
