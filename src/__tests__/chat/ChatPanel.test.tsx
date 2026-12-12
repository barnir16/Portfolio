import { beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useChat } from "@ai-sdk/react";
import { APICallError, type UIMessage } from "ai";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { starterQuestions } from "@/content/chat";
import { MAX_MESSAGE_CHARS, MAX_MESSAGES } from "@/lib/chat/limits";

// useChat talks to the server; here it's replaced with a controllable fake,
// so each test sets exactly the chat state it needs.
vi.mock("@ai-sdk/react", () => ({ useChat: vi.fn() }));

const sendMessage = vi.fn();
const stop = vi.fn();
const regenerate = vi.fn();

function mockChat(state: {
  messages?: UIMessage[];
  status?: "ready" | "submitted" | "streaming" | "error";
  error?: Error;
}) {
  vi.mocked(useChat).mockReturnValue({
    messages: state.messages ?? [],
    status: state.status ?? "ready",
    error: state.error,
    sendMessage,
    stop,
    regenerate,
  } as unknown as ReturnType<typeof useChat>);
}

function textMessage(role: "user" | "assistant", text: string, id: string) {
  return { id, role, parts: [{ type: "text", text }] } as UIMessage;
}

/** A back-and-forth conversation with the given number of messages. */
function conversation(length: number) {
  return Array.from({ length }, (_, i) =>
    textMessage(i % 2 === 0 ? "user" : "assistant", `Message ${i}`, `m${i}`),
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mockChat({});
});

describe("sending", () => {
  test("a starter question sends with one click", () => {
    render(<ChatPanel />);
    fireEvent.click(screen.getByRole("button", { name: starterQuestions[0] }));
    expect(sendMessage).toHaveBeenCalledWith({ text: starterQuestions[0] });
  });

  test("sends the typed question trimmed, with Send or Enter (not Shift+Enter)", () => {
    render(<ChatPanel />);
    const input = screen.getByLabelText("Your question");
    fireEvent.change(input, { target: { value: "  Hello  " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(sendMessage).toHaveBeenCalledWith({ text: "Hello" });
    expect(input).toHaveValue("");

    fireEvent.change(input, { target: { value: "Hi" } });
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
    expect(sendMessage).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(sendMessage).toHaveBeenLastCalledWith({ text: "Hi" });
  });

  test("can't send an empty question or type past the limit", () => {
    render(<ChatPanel />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(screen.getByLabelText("Your question")).toHaveAttribute(
      "maxLength",
      String(MAX_MESSAGE_CHARS),
    );
  });

  test("swaps Send for Stop while answering, and Stop stops", () => {
    mockChat({ status: "streaming", messages: conversation(2) });
    render(<ChatPanel />);
    expect(
      screen.queryByRole("button", { name: "Send" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(stop).toHaveBeenCalled();
  });
});

describe("limits", () => {
  test("marks only the replies that were cut off by the token limit", () => {
    mockChat({
      messages: [
        textMessage("user", "Tell me everything", "1"),
        {
          ...textMessage("assistant", "A very long answer", "2"),
          metadata: { finishReason: "length" },
        } as UIMessage,
        textMessage("user", "Thanks", "3"),
        {
          ...textMessage("assistant", "Short answer.", "4"),
          metadata: { finishReason: "stop" },
        } as UIMessage,
      ],
    });
    render(<ChatPanel />);
    expect(screen.getAllByText("- Answer shortened.")).toHaveLength(1);
  });

  test("warns near the question limit, then locks the input", () => {
    mockChat({ messages: conversation(MAX_MESSAGES - 2) });
    const { unmount } = render(<ChatPanel />);
    expect(screen.getByText("1 question left")).toBeInTheDocument();
    unmount();

    mockChat({ messages: conversation(MAX_MESSAGES) });
    render(<ChatPanel />);
    expect(screen.queryByLabelText("Your question")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      /reached the chat limit/,
    );
  });
});

describe("errors", () => {
  test("shows the server's specific message for a request mistake", () => {
    mockChat({
      status: "error",
      messages: conversation(1),
      error: new APICallError({
        message: "Request failed",
        url: "/api/chat",
        requestBodyValues: undefined,
        statusCode: 400,
        responseBody: JSON.stringify({
          error: {
            code: "MESSAGE_TOO_LONG",
            message: "Message 1 is too long.",
          },
        }),
      }),
    });
    render(<ChatPanel />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Message 1 is too long.",
    );
  });

  test("shows a generic message for other failures, without details, and retry works", () => {
    // A server failure carrying internal details.
    mockChat({
      status: "error",
      messages: conversation(1),
      error: new Error(
        JSON.stringify({
          error: { code: "MODEL_ERROR", message: "internal detail" },
        }),
      ),
    });
    const { unmount } = render(<ChatPanel />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent(/couldn't answer right now/);
    expect(alert).not.toHaveTextContent("internal detail");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(regenerate).toHaveBeenCalled();
    unmount();

    // An unexpected error, such as the network being down.
    mockChat({ status: "error", error: new Error("network down") });
    render(<ChatPanel />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      /couldn't answer right now/,
    );
  });
});
