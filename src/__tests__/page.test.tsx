import { expect, test } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { profile } from "@/content/profile";

/**
 * Smoke tests for the real home page, with the real content. The sections
 * only display fixed content, so one render here replaces per-section tests.
 */

test("renders every section with the real content, plus the chat button", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", { level: 1, name: profile.name }),
  ).toBeInTheDocument();
  for (const name of ["Projects", "Journey", "Skills", "Contact"]) {
    expect(screen.getByRole("region", { name })).toBeInTheDocument();
  }
  expect(
    screen.getByRole("button", { name: "Ask about Bar" }),
  ).toBeInTheDocument();
});

test("every nav link points to something that exists on the page", () => {
  const { container } = render(<Home />);
  const links = within(screen.getByRole("navigation")).getAllByRole("link");
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    const id = link.getAttribute("href")?.replace("#", "") ?? "";
    expect(
      container.ownerDocument.getElementById(id),
      `nav link "${link.textContent}" targets missing id "${id}"`,
    ).not.toBeNull();
  }
});
