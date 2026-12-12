import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChatMessage } from "@/components/chat/ChatMessage";

test("shows a visitor message as plain text, Markdown untouched", () => {
  render(<ChatMessage role="user" text="**not bold**" />);
  expect(screen.getByText("**not bold**")).toBeInTheDocument();
});

test("renders assistant Markdown: bold and lists", () => {
  render(<ChatMessage role="assistant" text={"**Bold**\n\n- One\n- Two"} />);
  expect(screen.getByText("Bold").tagName).toBe("STRONG");
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("opens outside links in a new tab, safely", () => {
  render(
    <ChatMessage role="assistant" text="[GitHub](https://github.com/test)" />,
  );
  const link = screen.getByRole("link", { name: "GitHub" });
  expect(link).toHaveAttribute("href", "https://github.com/test");
  expect(link).toHaveAttribute("target", "_blank");
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
});

test("keeps in-page links in the same tab", () => {
  render(<ChatMessage role="assistant" text="See [Projects](#projects)" />);
  const link = screen.getByRole("link", { name: "Projects" });
  expect(link).toHaveAttribute("href", "#projects");
  expect(link).not.toHaveAttribute("target");
});

test("does not render images or raw HTML from a reply", () => {
  const { container } = render(
    <ChatMessage
      role="assistant"
      text={"![tracker](https://example.com/x.png)\n\n<b>raw</b> text"}
    />,
  );
  expect(container.querySelector("img")).toBeNull();
  expect(container.querySelector("b")).toBeNull();
});

test("lets the browser pick the text direction (for Hebrew)", () => {
  const { container } = render(<ChatMessage role="assistant" text="שלום" />);
  expect(container.querySelector('[dir="auto"]')).toHaveTextContent("שלום");
});

test("labels who is speaking for screen readers", () => {
  render(<ChatMessage role="assistant" text="Hi" />);
  expect(screen.getByText("Assistant:")).toBeInTheDocument();
});

test("adds a separated note when a reply was shortened", () => {
  render(<ChatMessage role="assistant" text="A long answer" shortened />);
  expect(screen.getByText("- Answer shortened.")).toBeInTheDocument();
});

test("shows no note for a complete reply", () => {
  render(<ChatMessage role="assistant" text="A complete answer" />);
  expect(screen.queryByText("- Answer shortened.")).not.toBeInTheDocument();
});
