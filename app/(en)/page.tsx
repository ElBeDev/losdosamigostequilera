import { HomePage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("en", "");

export default function Page() {
  return <HomePage lang="en" />;
}
