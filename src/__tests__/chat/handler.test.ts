// @vitest-environment node
import { afterEach, describe, expect, test, vi } from "vitest";
import { APICallError, simulateReadableStream } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { handleChatRequest } from "@/lib/chat/handler";
import { MAX_OUTPUT_TOKENS } from "@/lib/chat/limits";

const instructions = "You are a test assistant.";

/** A fake model that streams back the given words, ending the given way. */
function fakeModel(words: string[], finish: "stop" | "length" = "stop") {
  return new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          { type: "text-start", id: "t1" },
          ...words.map((delta) => ({
            type: "text-delta" as const,
            id: "t1",
            delta,
          })),
          { type: "text-end", id: "t1" },
          {
            type: "finish",
            finishReason: { unified: finish, raw: undefined },
            usage: {
              inputTokens: {
                total: 1,
                noCache: 1,
                cacheRead: undefined,
                cacheWrite: undefined,
              },
              outputTokens: { total: 1, text: 1, reasoning: undefined },
            },
          },
        ],
      }),
    }),
  });
}

/** A request shaped like the ones the chat UI sends. */
function chatRequest(body: unknown) {
  return new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const question = {
  messages: [
    {
      id: "1",
      role: "user",
      parts: [{ type: "text", text: "What has Bar built?" }],
    },
  ],
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("successful requests", () => {
  test("streams the model's answer back", async () => {
    const response = await handleChatRequest(chatRequest(question), {
      model: fakeModel(["Bar built ", "PawfectPal."]),
      instructions,
    });
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).toContain("Bar built ");
    expect(text).toContain("PawfectPal.");
  });

  test("sends the model the instructions, the question and the reply limit", async () => {
    const model = fakeModel(["OK"]);
    const response = await handleChatRequest(chatRequest(question), {
      model,
      instructions,
    });
    await response.text(); // let the stream run to the end

    const call = model.doStreamCalls[0];
    expect(call.maxOutputTokens).toBe(MAX_OUTPUT_TOKENS);
    expect(call.prompt[0]).toMatchObject({
      role: "system",
      content: instructions,
    });
    expect(JSON.stringify(call.prompt)).toContain("What has Bar built?");
  });
});

describe("replies cut off by the token limit", () => {
  test("logs REPLY_TRUNCATED (no content) and tells the browser", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const response = await handleChatRequest(chatRequest(question), {
      model: fakeModel(["A very long answer"], "length"),
      instructions,
    });
    const text = await response.text();
    expect(text).toContain('"messageMetadata":{"finishReason":"length"}');
    expect(warn).toHaveBeenCalledWith(
      `[chat] REPLY_TRUNCATED: the reply hit the ${MAX_OUTPUT_TOKENS}-token limit.`,
    );
    expect(JSON.stringify(warn.mock.calls)).not.toContain(
      "What has Bar built?",
    );
  });

  test("a complete reply logs nothing and is marked as finished", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const response = await handleChatRequest(chatRequest(question), {
      model: fakeModel(["Short answer."]),
      instructions,
    });
    const text = await response.text();
    expect(text).toContain('"messageMetadata":{"finishReason":"stop"}');
    expect(warn).not.toHaveBeenCalled();
  });
});

describe("rejected requests", () => {
  test("no model configured -> 503 MODEL_NOT_CONFIGURED, details logged", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const response = await handleChatRequest(chatRequest(question), {
      model: undefined,
      instructions,
    });
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      error: {
        code: "MODEL_NOT_CONFIGURED",
        message: "The chat is not available right now.",
      },
    });
    expect(log).toHaveBeenCalledWith(expect.stringContaining("CHAT_MODEL"));
  });

  test("invalid JSON -> 400 INVALID_JSON", async () => {
    const response = await handleChatRequest(chatRequest("{not json"), {
      model: fakeModel(["unused"]),
      instructions,
    });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: {
        code: "INVALID_JSON",
        message: "The request body must be valid JSON.",
      },
    });
  });

  test("invalid messages -> 400 with the validator's code, model never called", async () => {
    const model = fakeModel(["unused"]);
    const response = await handleChatRequest(
      chatRequest({
        messages: [
          { id: "1", role: "user", parts: [{ type: "text", text: "  " }] },
        ],
      }),
      { model, instructions },
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({
      error: { code: "EMPTY_MESSAGE", message: "Message 1 is empty." },
    });
    expect(model.doStreamCalls).toHaveLength(0);
  });
});

describe("model failures", () => {
  test("reports MODEL_ERROR in the stream without leaking details", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const model = new MockLanguageModelV4({
      doStream: async () => {
        throw new Error("secret provider detail");
      },
    });
    const response = await handleChatRequest(chatRequest(question), {
      model,
      instructions,
    });
    const text = await response.text();
    expect(text).toContain("MODEL_ERROR");
    expect(text).not.toContain("secret provider detail");
    // The details still reach the server logs, for debugging.
    expect(log).toHaveBeenCalledWith(
      expect.stringContaining(
        "[chat] MODEL_ERROR: Error: secret provider detail",
      ),
    );
  });

  test("never writes the visitor's messages to the logs", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    // Provider errors carry the request they were sending - including
    // the visitor's question - so the handler must not log them whole.
    const model = new MockLanguageModelV4({
      doStream: async () => {
        throw new APICallError({
          message: "Provider unavailable",
          url: "https://provider.example/v1",
          requestBodyValues: { messages: ["What has Bar built?"] },
          statusCode: 503,
          isRetryable: false,
        });
      },
    });
    const response = await handleChatRequest(chatRequest(question), {
      model,
      instructions,
    });
    await response.text();
    const logged = JSON.stringify(log.mock.calls);
    expect(logged).toContain("Provider unavailable");
    expect(logged).toContain("503");
    expect(logged).not.toContain("What has Bar built?");
  });
});
