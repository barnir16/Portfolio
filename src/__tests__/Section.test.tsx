import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Section } from "@/components/Section";

test("shows the title as a level-2 heading", () => {
  render(
    <Section id="projects" title="Projects">
      <p>Content</p>
    </Section>,
  );
  expect(
    screen.getByRole("heading", { level: 2, name: "Projects" }),
  ).toBeInTheDocument();
});

test("has the given id, so in-page links like #projects can target it", () => {
  render(
    <Section id="projects" title="Projects">
      <p>Content</p>
    </Section>,
  );
  // A <section> labelled by its heading is exposed as a "region" landmark,
  // named after the heading - the same way screen readers list it.
  expect(screen.getByRole("region", { name: "Projects" })).toHaveAttribute(
    "id",
    "projects",
  );
});

test("shows its content and the optional description", () => {
  render(
    <Section id="projects" title="Projects" description="Things I built.">
      <p>Content</p>
    </Section>,
  );
  expect(screen.getByText("Content")).toBeInTheDocument();
  expect(screen.getByText("Things I built.")).toBeInTheDocument();
});

test("works without a description", () => {
  render(
    <Section id="skills" title="Skills">
      <p>Content</p>
    </Section>,
  );
  expect(screen.getByRole("region", { name: "Skills" })).toBeInTheDocument();
  expect(screen.getByText("Content")).toBeInTheDocument();
});
