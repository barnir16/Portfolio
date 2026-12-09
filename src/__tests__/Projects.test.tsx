import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Projects } from "@/components/Projects";
import type { Project } from "@/content/projects";

/** Builds a minimal sample project with the given title. */
function makeProject(title: string): Project {
  return {
    title,
    summary: `${title} summary.`,
    highlights: [],
    tech: [],
    links: {},
  };
}

test("shows one card per project, in list order", () => {
  render(
    <Projects
      projects={[
        makeProject("First"),
        makeProject("Second"),
        makeProject("Third"),
      ]}
    />,
  );
  expect(screen.getByRole("region", { name: "Projects" })).toBeInTheDocument();
  const titles = screen
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
  expect(titles).toEqual(["First", "Second", "Third"]);
});

test("is hidden when there are no projects", () => {
  render(<Projects projects={[]} />);
  expect(
    screen.queryByRole("region", { name: "Projects" }),
  ).not.toBeInTheDocument();
});
