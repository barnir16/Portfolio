import {
  APICallError,
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type LanguageModel,
} from "ai";
import { chatErrorResponse, type ChatErrorBody } from "@/lib/chat/errors";
import { MAX_OUTPUT_TOKENS } from "@/lib/chat/limits";
import { validateChatMessages } from "@/lib/chat/validate";

type HandlerOptions = {
  /**
   * The model to answer with. In production this is the CHAT_MODEL
   * environment variable (a gateway model ID); in tests it's a fake model.
   * Undefined means the server isn't configured.
   */
  model: LanguageModel | undefined;
  /** The assistant's instructions (the system prompt). */
  instructions: string;
};

/** What a visitor sees if the model fails mid-answer. */
const modelErrorBody: ChatErrorBody = {
  error: {
    code: "MODEL_ERROR",
    message: "The assistant could not answer right now. Please try again.",
  },
};

/**
 * A one-line summary of an error for the server logs.
 * Never log the error object itself: provider errors carry the request
 * they were sending, which includes the visitor's messages.
 */
function summarizeError(error: unknown): string {
  if (!(error instanceof Error)) {
    return String(error);
  }
  const status = APICallError.isInstance(error)
    ? ` (status ${error.statusCode ?? "unknown"})`
    : "";
  return `${error.name}: ${error.message}${status}`;
}

/**
 * Handles one chat request: checks the setup, validates the input, then
 * streams the model's answer back.
 *
 * The model is passed in rather than created here, so tests can swap in
 * a fake model - no network, no token, no cost.
 *
 * Errors caused by the request get a specific code and message (400).
 * Server-side failures show the visitor only a generic message, while the
 * full details go to the server logs. Visitor messages are never logged.
 */
export async function handleChatRequest(
  request: Request,
  { model, instructions }: HandlerOptions,
): Promise<Response> {
  if (!model) {
    console.error(
      "[chat] MODEL_NOT_CONFIGURED: set the CHAT_MODEL environment variable (Vercel project settings, then redeploy; locally run `npx vercel env pull .env.local`).",
    );
    return chatErrorResponse(
      {
        code: "MODEL_NOT_CONFIGURED",
        message: "The chat is not available right now.",
      },
      503,
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return chatErrorResponse(
      { code: "INVALID_JSON", message: "The request body must be valid JSON." },
      400,
    );
  }

  const validation = await validateChatMessages(body);
  if (!validation.ok) {
    return chatErrorResponse(validation.error, 400);
  }

  const result = streamText({
    model,
    instructions,
    messages: await convertToModelMessages(validation.messages),
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    // If the visitor presses Stop or leaves, stop generating (and paying).
    abortSignal: request.signal,
    // Replaces the SDK's default logging, which prints the whole error -
    // including the visitor's messages. The summary is logged once, below.
    onError: () => {},
    // A reply cut off by the token limit is logged (without its content),
    // so it shows up in the Vercel logs if it ever happens.
    onEnd: ({ finishReason }) => {
      if (finishReason === "length") {
        console.warn(
          `[chat] REPLY_TRUNCATED: the reply hit the ${MAX_OUTPUT_TOKENS}-token limit.`,
        );
      }
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      // Tells the browser how each reply ended, so the chat can mark a
      // reply that was cut off.
      messageMetadata: ({ part }) =>
        part.type === "finish"
          ? { finishReason: part.finishReason }
          : undefined,
      // A failure mid-stream can't change the HTTP status anymore, so it's
      // reported inside the stream. Details go to the logs only.
      onError: (error) => {
        console.error(`[chat] MODEL_ERROR: ${summarizeError(error)}`);
        return JSON.stringify(modelErrorBody);
      },
    }),
  });
}
