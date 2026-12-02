import { About } from "@/components/About";
import { profile } from "@/content/profile";

/**
 * Home page - one scrolling page.
 * Sections are added here one chunk at a time (About first).
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <About profile={profile} />
    </main>
  );
}
