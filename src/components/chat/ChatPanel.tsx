"use client";

import { useChat } from "@ai-sdk/react";
import { APICallError, DefaultChatTransport } from "ai";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { primaryButton, secondaryButton } from "@/components/buttonStyles";
import { ChatMessage } from "@/components/chat/ChatMessage";
import {
  chatAssistantName,
  chatDisclaimer,
  starterQuestions,
} from "@/content/chat";
import { parseChatError } from "@/lib/chat/errors";
import { MAX_MESSAGE_CHARS, questionsLeft } from "@/lib/chat/limits";
import { wasShortened, type ChatUIMessage } from "@/lib/chat/metadata";

/**
 * Created once, outside the component, so it isn't rebuilt on every render.
 * It sends the conversation to our own API route - the browser never talks
 * to the AI provider directly.
 */
const transport = new DefaultChatTransport({ api: "/api/chat" });

const GENERIC_ERROR =
  "The assistant couldn't answer right now. Please try again in a moment.";
const LIMIT_REACHED =
  "You've reached the chat limit. Refresh the page to start a new conversation.";

/** Show the character counter once the visitor is this close to the limit. */
const COUNTER_THRESHOLD = Math.floor(MAX_MESSAGE_CHARS * 0.8);

type ChatPanelProps = {
  /** Shows a Close button when given. */
  onClose?: () => void;
  /** Moves keyboard focus to the input whenever this becomes true. */
  isOpen?: boolean;
};

/** Joins a message's text parts into one string. */
function messageText(message: ChatUIMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

/**
 * Turns an error into something safe to show a visitor.
 * Mistakes in the visitor's own request keep the server's specific message;
 * server-side failures get a generic one (their details are in the logs).
 */
function describeError(error: Error | undefined): string | null {
  if (!error) {
    return null;
  }
  const body = APICallError.isInstance(error)
    ? error.responseBody
    : error.message;
  const parsed = parseChatError(body);
  if (
    !parsed ||
    parsed.code === "MODEL_ERROR" ||
    parsed.code === "MODEL_NOT_CONFIGURED"
  ) {
    return GENERIC_ERROR;
  }
  return parsed.message;
}

/**
 * The chat itself: messages, starter questions, input and status.
 * Conversations live only in this browser tab - nothing is saved,
 * and a refresh starts over (which also resets the message limit).
 */
export function ChatPanel({ onClose, isOpen = true }: ChatPanelProps) {
  const { messages, sendMessage, status, error, stop, regenerate } =
    useChat<ChatUIMessage>({ transport });
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const busy = status === "submitted" || status === "streaming";
  const left = questionsLeft(messages.length);
  const limitReached = left === 0;
  const canSend = !busy && !limitReached && input.trim() !== "";
  const errorMessage = describeError(error);

  // Focus the input when the chat opens.
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Keep the newest message in view.
  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [messages, status]);

  function send(text: string) {
    if (busy || limitReached) {
      return;
    }
    void sendMessage({ text });
  }

  function submit() {
    if (!canSend) {
      return;
    }
    send(input.trim());
    setInput("");
  }

  // Enter sends; Shift+Enter adds a new line.
  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  const hints = [
    input.length >= COUNTER_THRESHOLD &&
      `${input.length}/${MAX_MESSAGE_CHARS} characters`,
    left > 0 &&
      left <= 3 &&
      `${left} ${left === 1 ? "question" : "questions"} left`,
  ].filter(Boolean);

  return (
    <section
      aria-label={chatAssistantName}
      className="flex h-full flex-col bg-background"
    >
      <header className="flex items-center justify-between gap-4 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <h2 className="text-base font-semibold">{chatAssistantName}</h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="rounded-full px-3 py-1 text-sm text-zinc-600 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent dark:text-zinc-400"
          >
            Close
          </button>
        )}
      </header>

      {/* role="log" + aria-live: screen readers announce new replies. */}
      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {messages.length === 0 && (
          <div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Ask about Bar&apos;s projects, background and skills.
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {starterQuestions.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => send(question)}
                    disabled={busy}
                    className={secondaryButton}
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            role={message.role}
            text={messageText(message)}
            shortened={wasShortened(message)}
          />
        ))}

        {status === "submitted" && (
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Thinking...
          </p>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mx-4 mb-2 rounded-lg border border-red-300 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:text-red-300"
        >
          <p>{errorMessage}</p>
          {!limitReached && (
            <button
              type="button"
              onClick={() => void regenerate()}
              className="mt-1 font-medium underline underline-offset-2"
            >
              Try again
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="border-t border-zinc-200 px-4 py-3 dark:border-zinc-800"
      >
        {limitReached ? (
          <p role="status" className="text-sm">
            {LIMIT_REACHED}
          </p>
        ) : (
          <>
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            {/* maxLength stops typing past the server's limit. */}
            <textarea
              id="chat-input"
              ref={inputRef}
              rows={2}
              value={input}
              maxLength={MAX_MESSAGE_CHARS}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question..."
              dir="auto"
              className="w-full resize-none rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-accent dark:border-zinc-700"
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {hints.join(" · ")}
              </p>
              {busy ? (
                <button
                  type="button"
                  onClick={() => void stop()}
                  className={secondaryButton}
                >
                  Stop
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canSend}
                  className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  Send
                </button>
              )}
            </div>
          </>
        )}
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          {chatDisclaimer}
        </p>
      </form>
    </section>
  );
}
