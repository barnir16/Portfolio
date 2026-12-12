import { expect, test } from "vitest";
import { parseChatError } from "@/lib/chat/errors";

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
