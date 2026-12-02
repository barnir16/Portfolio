import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
// "@/" is the import alias from tsconfig.json. Importing through it here also
// proves the alias works in tests - if the setup breaks, this file fails loudly.
import Home from "@/app/page";

// Cleanup between tests and the jest-dom matchers come from vitest.setup.ts.

test("renders the greeting heading", () => {
  render(<Home />);
  expect(
    screen.getByRole("heading", {
      level: 1,
      name: /portfolio is still hatching/i,
    }),
  ).toBeInTheDocument();
});
