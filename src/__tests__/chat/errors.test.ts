import { expect, test } from "vitest";
import { chatErrorResponse, parseChatError } from "@/lib/chat/errors";

test("builds a JSON error response with the given status", async () => {
  const response = chatErrorResponse(
    { code: "EMPTY_MESSAGE", message: "Message 1 is empty." },
    400,
  );
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({
    error: { code: "EMPTY_MESSAGE", message: "Message 1 is empty." },
  });
});

test("reads an error back out of a response body", () => {
  const text = JSON.stringify({
    error: { code: "MODEL_ERROR", message: "Try again." },
  });
  expect(parseChatError(text)).toEqual({
    code: "MODEL_ERROR",
    message: "Try again.",
  });
});

test("returns null for text that isn't one of our errors", () => {
  expect(parseChatError(undefined)).toBeNull();
  expect(parseChatError("")).toBeNull();
  expect(parseChatError("not json")).toBeNull();
  expect(parseChatError(JSON.stringify({ hello: "world" }))).toBeNull();
  expect(parseChatError(JSON.stringify({ error: { code: 1 } }))).toBeNull();
});
