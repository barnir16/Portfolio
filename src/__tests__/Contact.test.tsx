import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Contact } from "@/components/Contact";

const props = {
  message: "Reach out any time.",
  email: "test@example.com",
  links: [
    { label: "GitHub", href: "https://github.com/test" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/test" },
  ],
};

test("shows the message", () => {
  render(<Contact {...props} />);
  expect(screen.getByRole("region", { name: "Contact" })).toBeInTheDocument();
  expect(screen.getByText("Reach out any time.")).toBeInTheDocument();
});

test("shows email, GitHub and LinkedIn links with the right addresses", () => {
  render(<Contact {...props} />);
  expect(
    screen.getByRole("link", { name: "test@example.com" }),
  ).toHaveAttribute("href", "mailto:test@example.com");
  expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/test",
  );
  expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/test",
  );
});
