/**
 * Error codes for the chat API, shared by the server (which sends them)
 * and the chat UI (which reads them). Safe to import in the browser.
 */

export type ChatErrorCode =
  | "INVALID_JSON"
  | "INVALID_MESSAGES"
  | "TOO_MANY_MESSAGES"
  | "EMPTY_MESSAGE"
  | "MESSAGE_TOO_LONG"
  | "ROLE_NOT_ALLOWED"
  | "MODEL_NOT_CONFIGURED"
  | "MODEL_ERROR";

export type ChatError = {
  code: ChatErrorCode;
  /** Human-readable, safe to show to a visitor. */
  message: string;
};

/** Shape of every error response body from /api/chat. */
export type ChatErrorBody = {
  error: ChatError;
};

/** Builds a JSON error response, e.g. 400 with { error: { code, message } }. */
export function chatErrorResponse(error: ChatError, status: number): Response {
  const body: ChatErrorBody = { error };
  return Response.json(body, { status });
}

/**
 * Reads a ChatError out of text such as a response body.
 * Returns null when the text isn't one of our error bodies, so callers can
 * fall back to a generic message.
 */
export function parseChatError(text: string | undefined): ChatError | null {
  if (!text) {
    return null;
  }
  try {
    const data: unknown = JSON.parse(text);
    if (
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof data.error === "object" &&
      data.error !== null &&
      "code" in data.error &&
      "message" in data.error &&
      typeof data.error.code === "string" &&
      typeof data.error.message === "string"
    ) {
      return data.error as ChatError;
    }
    return null;
  } catch {
    return null;
  }
}
