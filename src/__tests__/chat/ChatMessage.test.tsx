import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChatMessage } from "@/components/chat/ChatMessage";

test("renders reply Markdown safely, and visitor text as plain text", () => {
  const { container, unmount } = render(
    <ChatMessage
      role="assistant"
      text={
        "**Bold**\n\n![tracker](https://example.com/x.png)\n\n<b>raw</b> text"
      }
    />,
  );
  expect(screen.getByText("Bold").tagName).toBe("STRONG");
  // No images (tracking pixels) and no raw HTML from the model.
  expect(container.querySelector("img")).toBeNull();
  expect(container.querySelector("b")).toBeNull();
  unmount();

  render(<ChatMessage role="user" text="**not bold**" />);
  expect(screen.getByText("**not bold**")).toBeInTheDocument();
});

test("opens outside links in a safe new tab, in-page links in the same tab", () => {
  render(
    <ChatMessage
      role="assistant"
      text="[GitHub](https://github.com/test) and [Projects](#projects)"
    />,
  );
  const outside = screen.getByRole("link", { name: "GitHub" });
  expect(outside).toHaveAttribute("target", "_blank");
  expect(outside).toHaveAttribute("rel", "noopener noreferrer");
  expect(screen.getByRole("link", { name: "Projects" })).not.toHaveAttribute(
    "target",
  );
});
