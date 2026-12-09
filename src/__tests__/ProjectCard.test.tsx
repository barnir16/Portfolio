import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/content/projects";

/**
 * Made-up sample data, so these tests check how a card behaves -
 * editing the real projects later never breaks them.
 */
const sample: Project = {
  title: "Sample Project",
  summary: "A short summary.",
  highlights: ["First highlight", "Second highlight"],
  tech: ["React", "FastAPI"],
  links: {
    github: "https://github.com/test/sample",
    live: "https://sample.example.com",
  },
};

test("shows the title, summary and every highlight", () => {
  render(<ProjectCard project={sample} />);
  expect(
    screen.getByRole("heading", { level: 3, name: "Sample Project" }),
  ).toBeInTheDocument();
  expect(screen.getByText("A short summary.")).toBeInTheDocument();
  expect(screen.getByText("First highlight")).toBeInTheDocument();
  expect(screen.getByText("Second highlight")).toBeInTheDocument();
});

test("shows each technology", () => {
  render(<ProjectCard project={sample} />);
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.getByText("FastAPI")).toBeInTheDocument();
});

test("shows GitHub and live links with the right addresses", () => {
  render(<ProjectCard project={sample} />);
  // Link names include the project title, so a screen reader hears
  // "Sample Project on GitHub" instead of five identical "GitHub" links.
  expect(
    screen.getByRole("link", { name: "Sample Project on GitHub" }),
  ).toHaveAttribute("href", "https://github.com/test/sample");
  expect(
    screen.getByRole("link", { name: "Sample Project live site" }),
  ).toHaveAttribute("href", "https://sample.example.com");
});

test("renders without links", () => {
  render(<ProjectCard project={{ ...sample, links: {} }} />);
  expect(
    screen.getByRole("heading", { name: "Sample Project" }),
  ).toBeInTheDocument();
  expect(screen.queryAllByRole("link")).toHaveLength(0);
});

test("shows an image with its alt text", () => {
  render(
    <ProjectCard
      project={{
        ...sample,
        media: [{ type: "image", src: "/shot.png", alt: "Home screen" }],
      }}
    />,
  );
  expect(screen.getByRole("img", { name: "Home screen" })).toBeInTheDocument();
});

test("shows a video with controls and a poster", () => {
  const { container } = render(
    <ProjectCard
      project={{
        ...sample,
        media: [{ type: "video", src: "/demo.mp4", poster: "/poster.png" }],
      }}
    />,
  );
  // <video> has no ARIA role, so it is found by tag name.
  const video = container.querySelector("video");
  expect(video).not.toBeNull();
  expect(video).toHaveAttribute("controls");
  expect(video).toHaveAttribute("poster", "/poster.png");
});

test("renders without media", () => {
  const { container } = render(<ProjectCard project={sample} />);
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  expect(container.querySelector("video")).toBeNull();
});
