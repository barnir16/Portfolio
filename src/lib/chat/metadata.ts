import type { UIMessage } from "ai";

/**
 * Extra information the server attaches to each assistant reply.
 * Shared by the API (which sends it) and the chat UI (which reads it).
 */
export type ChatMessageMetadata = {
  /** "stop" = finished normally; "length" = cut off by the token limit. */
  finishReason?: string;
};

/** A chat message carrying our metadata. */
export type ChatUIMessage = UIMessage<ChatMessageMetadata>;

/** True when a reply was cut off by the output-token limit. */
export function wasShortened(message: ChatUIMessage): boolean {
  return message.metadata?.finishReason === "length";
}
