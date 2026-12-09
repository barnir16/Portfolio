import { safeValidateUIMessages, type UIMessage } from "ai";
import type { ChatError } from "@/lib/chat/errors";
import {
  MAX_MESSAGE_CHARS,
  MAX_MESSAGES,
  MAX_REPLY_CHARS,
} from "@/lib/chat/limits";

export type ValidationResult =
  { ok: true; messages: UIMessage[] } | { ok: false; error: ChatError };

/** Joins the text parts of a message into one string. */
function messageText(message: UIMessage): string {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

/**
 * Checks a parsed request body before anything reaches the model.
 *
 * The browser is never trusted: it could send anything. Each problem gets
 * its own error code and a message that says exactly what is wrong, so a
 * failing request is easy to pinpoint. Order matters - cheap checks first.
 */
export async function validateChatMessages(
  body: unknown,
): Promise<ValidationResult> {
  if (typeof body !== "object" || body === null || !("messages" in body)) {
    return fail(
      "INVALID_MESSAGES",
      'The request body must be an object with a "messages" array.',
    );
  }

  const raw = body.messages;
  if (!Array.isArray(raw)) {
    return fail("INVALID_MESSAGES", '"messages" must be an array.');
  }
  if (raw.length === 0) {
    return fail(
      "INVALID_MESSAGES",
      '"messages" must contain at least one message.',
    );
  }
  if (raw.length > MAX_MESSAGES) {
    return fail(
      "TOO_MANY_MESSAGES",
      `This conversation has ${raw.length} messages; the limit is ${MAX_MESSAGES}. Refresh the page to start a new conversation.`,
    );
  }

  // The AI SDK's own validator checks each message's structure.
  const validated = await safeValidateUIMessages({ messages: raw });
  if (!validated.success) {
    return fail(
      "INVALID_MESSAGES",
      `The messages are not in the expected format: ${validated.error.message}`,
    );
  }
  const messages = validated.data;

  for (const [index, message] of messages.entries()) {
    const position = index + 1;

    // A "system" message from the browser is a prompt-injection attempt:
    // only the server sets the assistant's instructions.
    if (message.role === "system") {
      return fail(
        "ROLE_NOT_ALLOWED",
        `Message ${position} has the role "system", which is not allowed.`,
      );
    }

    const text = messageText(message);

    if (message.role === "user") {
      // Visitors may only send text - no files or images, which cost more.
      const other = message.parts.find((part) => part.type !== "text");
      if (other) {
        return fail(
          "INVALID_MESSAGES",
          `Message ${position} contains unsupported content ("${other.type}"); only text is allowed.`,
        );
      }
      if (text.trim() === "") {
        return fail("EMPTY_MESSAGE", `Message ${position} is empty.`);
      }
      if (text.length > MAX_MESSAGE_CHARS) {
        return fail(
          "MESSAGE_TOO_LONG",
          `Message ${position} is ${text.length} characters; the limit is ${MAX_MESSAGE_CHARS}.`,
        );
      }
    } else if (text.length > MAX_REPLY_CHARS) {
      return fail(
        "MESSAGE_TOO_LONG",
        `Message ${position} (assistant) is ${text.length} characters; the limit is ${MAX_REPLY_CHARS}.`,
      );
    }
  }

  if (messages[messages.length - 1].role !== "user") {
    return fail("INVALID_MESSAGES", "The last message must be from the user.");
  }

  return { ok: true, messages };
}

function fail(code: ChatError["code"], message: string): ValidationResult {
  return { ok: false, error: { code, message } };
}
