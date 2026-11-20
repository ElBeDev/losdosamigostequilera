import { TequilasPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("en", "tequilas");

export default function Page() {
  return <TequilasPage lang="en" />;
}
