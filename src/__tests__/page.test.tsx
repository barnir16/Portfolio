import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
// "@/" is the import alias from tsconfig.json. Importing through it here also
// proves the alias works in tests - if the setup breaks, this file fails loudly.
import Home from "@/app/page";
import { profile } from "@/content/profile";

// Cleanup between tests and the jest-dom matchers come from vitest.setup.ts.

test("home page shows the About section with the real profile name", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { level: 1, name: profile.name }),
  ).toBeInTheDocument();
});

test("home page shows the Projects section after About", () => {
  render(<Home />);
  const aboutHeading = screen.getByRole("heading", { level: 1 });
  const projects = screen.getByRole("region", { name: "Projects" });
  // compareDocumentPosition tells where one element sits relative to another.
  expect(
    aboutHeading.compareDocumentPosition(projects) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});

test("home page shows the Journey section after Projects", () => {
  render(<Home />);
  const projects = screen.getByRole("region", { name: "Projects" });
  const journey = screen.getByRole("region", { name: "Journey" });
  expect(
    projects.compareDocumentPosition(journey) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy();
});
