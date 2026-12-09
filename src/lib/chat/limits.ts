/**
 * Chat limits, shared by the API route (which enforces them) and the chat
 * UI (which warns before sending). They are not secret, so they live in
 * code. The model name is different: it lives in the CHAT_MODEL
 * environment variable, so it can change without a code change.
 */

/** Most messages (visitor + assistant) one conversation may contain. */
export const MAX_MESSAGES = 20;

/** Longest visitor message, in characters. */
export const MAX_MESSAGE_CHARS = 1000;

/**
 * Longest assistant message accepted back from the browser, in characters.
 * The browser sends the whole conversation each time, so without this cap
 * someone could stuff fake "assistant" messages to inflate token costs.
 * Generous on purpose: a full reply (MAX_OUTPUT_TOKENS) must always fit.
 */
export const MAX_REPLY_CHARS = 4000;

/** Longest reply the model may write, in tokens - caps the cost per answer. */
export const MAX_OUTPUT_TOKENS = 500;

/**
 * How many more questions a visitor can ask, given the conversation so far.
 * Each question adds two messages (question + reply), and the next request
 * must still fit within MAX_MESSAGES.
 */
export function questionsLeft(messageCount: number): number {
  return Math.max(0, Math.floor((MAX_MESSAGES - messageCount + 1) / 2));
}
