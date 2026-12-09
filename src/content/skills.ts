/**
 * Skills, shown in the Skills section as labelled groups of tags.
 * Groups and items appear in the order written here.
 */

export type SkillGroup = {
  /** Group title, e.g. "Frontend". */
  label: string;
  /** Skills in the group, each shown as a Tag. */
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Programming languages",
    items: ["Python", "Java", "SQL", "Kotlin", "C", "JavaScript", "TypeScript"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Backend & Data",
    items: [
      "FastAPI",
      "Node.js",
      "REST APIs",
      "PostgreSQL",
      "Pandas",
      "scikit-learn",
    ],
  },
  {
    label: "Mobile",
    items: ["Android", "Kotlin", "MVVM", "Room"],
  },
  {
    label: "AI",
    items: [
      "Gemini API",
      "Context engineering",
      "Claude Code",
      "ChatGPT",
      "Cursor",
    ],
  },
  {
    label: "DevOps & Cloud",
    items: [
      "Docker",
      "GitHub Actions",
      "Linux",
      "AWS (Academy Cloud Foundations)",
      "Vercel",
    ],
  },
  {
    label: "Testing",
    items: ["JUnit", "Vitest", "Testing Library", "Playwright"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Google Sheets", "Excel"],
  },
  {
    label: "Spoken languages",
    items: ["Hebrew (native)", "English (fluent)"],
  },
];
