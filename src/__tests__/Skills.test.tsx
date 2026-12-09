import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Skills } from "@/components/Skills";

test("shows each group title and its skills", () => {
  render(
    <Skills
      groups={[
        { label: "Frontend", items: ["React", "Next.js"] },
        { label: "Backend", items: ["FastAPI"] },
      ]}
    />,
  );
  expect(screen.getByRole("region", { name: "Skills" })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "Frontend" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { level: 3, name: "Backend" }),
  ).toBeInTheDocument();
  expect(screen.getByText("React")).toBeInTheDocument();
  expect(screen.getByText("Next.js")).toBeInTheDocument();
  expect(screen.getByText("FastAPI")).toBeInTheDocument();
});

test("is hidden when there are no groups", () => {
  render(<Skills groups={[]} />);
  expect(
    screen.queryByRole("region", { name: "Skills" }),
  ).not.toBeInTheDocument();
});
