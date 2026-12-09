import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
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

test("sections appear in order: About, Projects, Journey, Skills, Contact", () => {
  render(<Home />);
  const sections = [
    profile.name,
    "Projects",
    "Journey",
    "Skills",
    "Contact",
  ].map((name) => screen.getByRole("region", { name }));
  // Each section must come after the one before it.
  // compareDocumentPosition tells where one element sits relative to another.
  for (let i = 1; i < sections.length; i++) {
    expect(
      sections[i - 1].compareDocumentPosition(sections[i]) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  }
});

test("every nav link points to something that exists on the page", () => {
  const { container } = render(<Home />);
  const links = within(screen.getByRole("navigation")).getAllByRole("link");
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const id = link.getAttribute("href")?.replace("#", "") ?? "";
    // A broken anchor would make this null.
    expect(
      container.ownerDocument.getElementById(id),
      `nav link "${link.textContent}" targets missing id "${id}"`,
    ).not.toBeNull();
  }
});

test("offers the chat button", () => {
  render(<Home />);
  expect(
    screen.getByRole("button", { name: "Ask about Bar" }),
  ).toBeInTheDocument();
});
