import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { About } from "@/components/About";
import type { Profile } from "@/content/profile";

/**
 * Component tests use made-up sample data, not the real profile.
 * That way the tests check how About behaves, and editing your real
 * bio later never breaks them.
 */
const sample: Profile = {
  name: "Test Person",
  title: "Test Title",
  bio: ["First paragraph.", "Second paragraph."],
  funFact: "A fun fact.",
  email: "test@example.com",
  links: [
    { label: "GitHub", href: "https://github.com/test" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/test" },
  ],
};

test("shows the name as the main heading, plus the title", () => {
  render(<About profile={sample} />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Test Person" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Test Title")).toBeInTheDocument();
});

test("shows every bio paragraph and the fun fact", () => {
  render(<About profile={sample} />);
  expect(screen.getByText("First paragraph.")).toBeInTheDocument();
  expect(screen.getByText("Second paragraph.")).toBeInTheDocument();
  expect(screen.getByText("A fun fact.")).toBeInTheDocument();
});

test("shows the email as a mailto link", () => {
  render(<About profile={sample} />);
  expect(
    screen.getByRole("link", { name: "test@example.com" }),
  ).toHaveAttribute("href", "mailto:test@example.com");
});

test("shows each profile link with its address", () => {
  render(<About profile={sample} />);
  expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/test",
  );
  expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/test",
  );
});

test("hides the CV button when no CV is set", () => {
  render(<About profile={sample} />);
  expect(
    screen.queryByRole("link", { name: /download cv/i }),
  ).not.toBeInTheDocument();
});

test("shows the CV button when a CV is set", () => {
  render(<About profile={{ ...sample, cvUrl: "/cv/test.pdf" }} />);
  expect(screen.getByRole("link", { name: /download cv/i })).toHaveAttribute(
    "href",
    "/cv/test.pdf",
  );
});

test("shows the photo only when one is set", () => {
  const { unmount } = render(<About profile={sample} />);
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
  unmount();

  render(
    <About
      profile={{ ...sample, photo: { src: "/test.png", alt: "Test portrait" } }}
    />,
  );
  expect(
    screen.getByRole("img", { name: "Test portrait" }),
  ).toBeInTheDocument();
});
