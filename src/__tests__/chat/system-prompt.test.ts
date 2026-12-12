import { expect, test } from "vitest";
import {
  buildSystemPrompt,
  type ChatKnowledge,
} from "@/lib/chat/system-prompt";

const knowledge: ChatKnowledge = {
  assistantName: "Test assistant",
  profile: {
    name: "Test Person",
    title: "Test Title",
    bio: ["Bio paragraph."],
    funFact: "Fun fact.",
    email: "test@example.com",
    links: [{ label: "GitHub", href: "https://github.com/test" }],
    cvUrl: "/cv/test.pdf",
  },
  projects: [
    {
      title: "Project One",
      summary: "Project summary.",
      highlights: ["A highlight"],
      tech: ["React"],
      links: { github: "https://github.com/test/one" },
    },
  ],
  journey: [
    {
      title: "Role One",
      organization: "Org One",
      period: "2020 - 2021",
      highlights: ["Did a thing"],
    },
  ],
  skills: [{ label: "Frontend", items: ["React", "Next.js"] }],
  contactMessage: "Reach out any time.",
  navLinks: [{ label: "Projects", href: "#projects" }],
  additionalInfo: [],
};

test("includes every kind of site content", () => {
  const prompt = buildSystemPrompt(knowledge);
  for (const expected of [
    "Test assistant",
    "Test Person",
    "Test Title",
    "Bio paragraph.",
    "Fun fact.",
    "Project One",
    "Project summary.",
    "A highlight",
    "https://github.com/test/one",
    "Role One - Org One (2020 - 2021)",
    "Did a thing",
    "Frontend: React, Next.js",
    "Reach out any time.",
    "test@example.com",
    "/cv/test.pdf",
    "[Projects](#projects)",
  ]) {
    expect(prompt).toContain(expected);
  }
});
