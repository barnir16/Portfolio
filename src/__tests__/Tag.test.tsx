import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Tag } from "@/components/Tag";

test("shows its label", () => {
  render(<Tag>React</Tag>);
  expect(screen.getByText("React")).toBeInTheDocument();
});
