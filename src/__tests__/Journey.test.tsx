import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Journey, JourneyItem } from "@/components/Journey";
import type { JourneyEntry } from "@/content/journey";

/**
 * Made-up sample data, so these tests check behavior -
 * editing the real timeline later never breaks them.
 */
const sample: JourneyEntry = {
  title: "Sample Role",
  organization: "Sample Org",
  period: "Jan 2020 - Dec 2021",
  highlights: ["First point", "Second point"],
};

test("an entry shows its title, organization, period and highlights", () => {
  render(<JourneyItem entry={sample} />);
  expect(
    screen.getByRole("heading", { level: 3, name: "Sample Role" }),
  ).toBeInTheDocument();
  expect(screen.getByText("Sample Org")).toBeInTheDocument();
  expect(screen.getByText("Jan 2020 - Dec 2021")).toBeInTheDocument();
  expect(screen.getByText("First point")).toBeInTheDocument();
  expect(screen.getByText("Second point")).toBeInTheDocument();
});

test("an entry without highlights renders without an empty list", () => {
  render(<JourneyItem entry={{ ...sample, highlights: undefined }} />);
  expect(
    screen.getByRole("heading", { name: "Sample Role" }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("list")).not.toBeInTheDocument();
});

test("the section shows one entry per item, in list order", () => {
  render(
    <Journey
      entries={[
        { ...sample, title: "Newest" },
        { ...sample, title: "Middle" },
        { ...sample, title: "Oldest" },
      ]}
    />,
  );
  expect(screen.getByRole("region", { name: "Journey" })).toBeInTheDocument();
  const titles = screen
    .getAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent);
  expect(titles).toEqual(["Newest", "Middle", "Oldest"]);
});

test("the section is hidden when there are no entries", () => {
  render(<Journey entries={[]} />);
  expect(
    screen.queryByRole("region", { name: "Journey" }),
  ).not.toBeInTheDocument();
});
