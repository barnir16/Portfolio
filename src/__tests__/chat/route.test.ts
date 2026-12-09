// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest";
import { POST } from "@/app/api/chat/route";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

test("answers 503 MODEL_NOT_CONFIGURED when CHAT_MODEL is not set", async () => {
  vi.stubEnv("CHAT_MODEL", "");
  vi.spyOn(console, "error").mockImplementation(() => {});
  const response = await POST(
    new Request("http://localhost/api/chat", {
      method: "POST",
      body: JSON.stringify({ messages: [] }),
    }),
  );
  expect(response.status).toBe(503);
  expect(await response.json()).toMatchObject({
    error: { code: "MODEL_NOT_CONFIGURED" },
  });
});
