import { expect, test } from "vitest";
import { MAX_MESSAGES, questionsLeft } from "@/lib/chat/limits";

test("counts the questions a visitor can still ask", () => {
  expect(questionsLeft(0)).toBe(MAX_MESSAGES / 2);
  expect(questionsLeft(2)).toBe(MAX_MESSAGES / 2 - 1);
  expect(questionsLeft(MAX_MESSAGES - 2)).toBe(1);
  expect(questionsLeft(MAX_MESSAGES)).toBe(0);
});

test("never goes below zero", () => {
  expect(questionsLeft(MAX_MESSAGES + 5)).toBe(0);
});
