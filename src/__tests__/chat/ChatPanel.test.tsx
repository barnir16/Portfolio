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

describe("starting a conversation", () => {
  test("offers the starter questions, and clicking one sends it", () => {
    render(<ChatPanel />);
    fireEvent.click(screen.getByRole("button", { name: starterQuestions[0] }));
    expect(sendMessage).toHaveBeenCalledWith({ text: starterQuestions[0] });
  });

  test("sends the typed question, trimmed, and clears the input", () => {
    render(<ChatPanel />);
    const input = screen.getByLabelText("Your question");
    fireEvent.change(input, { target: { value: "  Hello  " } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(sendMessage).toHaveBeenCalledWith({ text: "Hello" });
    expect(input).toHaveValue("");
  });

  test("Enter sends, Shift+Enter does not", () => {
    render(<ChatPanel />);
    const input = screen.getByLabelText("Your question");
    fireEvent.change(input, { target: { value: "Hi" } });
    fireEvent.keyDown(input, { key: "Enter", shiftKey: true });
    expect(sendMessage).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(sendMessage).toHaveBeenCalledWith({ text: "Hi" });
  });

  test("can't send an empty question", () => {
    render(<ChatPanel />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
  });

  test("limits typing to the server's character limit", () => {
    render(<ChatPanel />);
    expect(screen.getByLabelText("Your question")).toHaveAttribute(
      "maxLength",
      String(MAX_MESSAGE_CHARS),
    );
  });
});

describe("during a conversation", () => {
  test("shows both sides of the conversation", () => {
    mockChat({
      messages: [
        textMessage("user", "What has Bar built?", "1"),
        textMessage("assistant", "PawfectPal and more.", "2"),
      ],
    });
    render(<ChatPanel />);
    expect(screen.getByText("What has Bar built?")).toBeInTheDocument();
    expect(screen.getByText("PawfectPal and more.")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: starterQuestions[0] }),
    ).not.toBeInTheDocument();
  });

  test("marks a reply that was cut off by the token limit", () => {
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

  test("shows a thinking indicator while waiting for the first words", () => {
    mockChat({ status: "submitted", messages: conversation(1) });
    render(<ChatPanel />);
    expect(screen.getByText("Thinking...")).toBeInTheDocument();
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

  test("shows the character count near the limit", () => {
    render(<ChatPanel />);
    fireEvent.change(screen.getByLabelText("Your question"), {
      target: { value: "a".repeat(MAX_MESSAGE_CHARS - 10) },
    });
    expect(
      screen.getByText(
        `${MAX_MESSAGE_CHARS - 10}/${MAX_MESSAGE_CHARS} characters`,
      ),
    ).toBeInTheDocument();
  });

  test("warns when only a few questions are left", () => {
    mockChat({ messages: conversation(MAX_MESSAGES - 2) });
    render(<ChatPanel />);
    expect(screen.getByText("1 question left")).toBeInTheDocument();
  });

  test("locks the input once the limit is reached", () => {
    mockChat({ messages: conversation(MAX_MESSAGES) });
    render(<ChatPanel />);
    expect(screen.queryByLabelText("Your question")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      /reached the chat limit/,
    );
  });
});

describe("errors", () => {
  function serverError(status: number, body: object) {
    return new APICallError({
      message: "Request failed",
      url: "/api/chat",
      requestBodyValues: undefined,
      statusCode: status,
      responseBody: JSON.stringify(body),
    });
  }

  test("shows the server's specific message for a request mistake", () => {
    mockChat({
      status: "error",
      messages: conversation(1),
      error: serverError(400, {
        error: { code: "MESSAGE_TOO_LONG", message: "Message 1 is too long." },
      }),
    });
    render(<ChatPanel />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Message 1 is too long.",
    );
  });

  test("shows a generic message for server failures, with a working retry", () => {
    mockChat({
      status: "error",
      messages: conversation(1),
      error: new Error(
        JSON.stringify({
          error: { code: "MODEL_ERROR", message: "internal detail" },
        }),
      ),
    });
    render(<ChatPanel />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent(/couldn't answer right now/);
    expect(alert).not.toHaveTextContent("internal detail");
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(regenerate).toHaveBeenCalled();
  });

  test("shows a generic message for unexpected errors", () => {
    mockChat({ status: "error", error: new Error("network down") });
    render(<ChatPanel />);
    expect(screen.getByRole("alert")).toHaveTextContent(
      /couldn't answer right now/,
    );
  });
});

test("the Close button calls onClose", () => {
  const onClose = vi.fn();
  render(<ChatPanel onClose={onClose} />);
  fireEvent.click(screen.getByRole("button", { name: "Close chat" }));
  expect(onClose).toHaveBeenCalled();
});

test("focuses the input when opened", () => {
  render(<ChatPanel isOpen />);
  expect(screen.getByLabelText("Your question")).toHaveFocus();
});
