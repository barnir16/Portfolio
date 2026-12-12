import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import type { Project } from "@/content/projects";

type ProjectsProps = {
  projects: Project[];
};

/**
 * Projects section: one card per project, in the order given.
 */
export function Projects({ projects }: ProjectsProps) {
  return (
    <Section
      id="projects"
      title="Projects"
      description="A selection of things I've built."
    >
      <ul className="space-y-8">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
