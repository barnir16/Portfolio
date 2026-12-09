import { About } from "@/components/About";
import { ChatLauncher } from "@/components/chat/ChatLauncher";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Journey } from "@/components/Journey";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { contactMessage } from "@/content/contact";
import { journey } from "@/content/journey";
import { navLinks } from "@/content/navigation";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { copyrightYear } from "@/content/site";
import { skills } from "@/content/skills";

/**
 * Home page - one scrolling page: nav, sections in display order, footer.
 * All text comes from src/content/, so this file only arranges sections.
 */
export default function Home() {
  return (
    <>
      <Nav name={profile.name} links={navLinks} />
      <main className="flex flex-1 flex-col">
        <About profile={profile} />
        <Projects projects={projects} />
        <Journey entries={journey} />
        <Skills groups={skills} />
        <Contact
          message={contactMessage}
          email={profile.email}
          links={profile.links}
        />
      </main>
      <Footer name={profile.name} year={copyrightYear} />
      <ChatLauncher />
    </>
  );
}
