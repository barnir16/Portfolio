import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Nav } from "@/components/Nav";

test("shows the name and a link to each section", () => {
  render(
    <Nav
      name="Test Person"
      links={[
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
      ]}
    />,
  );
  expect(screen.getByRole("navigation")).toBeInTheDocument();
  // The name works as a "back to top" link.
  expect(screen.getByRole("link", { name: "Test Person" })).toHaveAttribute(
    "href",
    "#top",
  );
  expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
    "href",
    "#projects",
  );
  expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
    "href",
    "#contact",
  );
});
