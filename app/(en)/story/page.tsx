import { StoryPage } from "@/components/Pages";
import { pageMeta } from "@/components/Root";

export const metadata = pageMeta("en", "story");

export default function Page() {
  return <StoryPage lang="en" />;
}
