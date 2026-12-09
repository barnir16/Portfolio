import { About } from "@/components/About";
import { Journey } from "@/components/Journey";
import { Projects } from "@/components/Projects";
import { journey } from "@/content/journey";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

/**
 * Home page - one scrolling page.
 * Sections are added here one chunk at a time, in display order.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <About profile={profile} />
      <Projects projects={projects} />
      <Journey entries={journey} />
    </main>
  );
}
