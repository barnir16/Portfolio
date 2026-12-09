import { expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChatLauncher } from "@/components/chat/ChatLauncher";

// The real panel needs the chat API; a stub is enough to test opening/closing.
const panelMounts = vi.fn();
vi.mock("@/components/chat/ChatPanel", async () => {
  const { useEffect } = await import("react");
  return {
    ChatPanel: ({ onClose }: { onClose: () => void }) => {
      useEffect(() => {
        panelMounts();
      }, []);
      return (
        <button type="button" onClick={onClose}>
          Stub close
        </button>
      );
    },
  };
});

test("starts closed, with nothing loaded", () => {
  render(<ChatLauncher />);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Ask about Bar" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
});

test("opens the chat when the button is clicked", () => {
  render(<ChatLauncher />);
  fireEvent.click(screen.getByRole("button", { name: "Ask about Bar" }));
  expect(screen.getByRole("dialog")).toBeVisible();
  expect(screen.getByRole("button", { name: "Ask about Bar" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});

test("Escape closes the chat and returns focus to the button", () => {
  render(<ChatLauncher />);
  const button = screen.getByRole("button", { name: "Ask about Bar" });
  fireEvent.click(button);
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(button).toHaveFocus();
});

test("keeps the conversation when closed and reopened", () => {
  panelMounts.mockClear();
  render(<ChatLauncher />);
  const button = screen.getByRole("button", { name: "Ask about Bar" });
  fireEvent.click(button);
  fireEvent.click(screen.getByRole("button", { name: "Stub close" }));
  fireEvent.click(button);
  // Mounted once: the same panel (and its conversation) is reused.
  expect(panelMounts).toHaveBeenCalledTimes(1);
});
