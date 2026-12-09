import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/Footer";

test("shows the copyright year and name", () => {
  render(<Footer name="Test Person" year={2030} />);
  expect(screen.getByRole("contentinfo")).toHaveTextContent(
    "© 2030 Test Person",
  );
});
