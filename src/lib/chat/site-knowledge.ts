import { additionalInfo, chatAssistantName } from "@/content/chat";
import { contactMessage } from "@/content/contact";
import { journey } from "@/content/journey";
import { navLinks } from "@/content/navigation";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import { buildSystemPrompt } from "@/lib/chat/system-prompt";

/**
 * The assistant's instructions, built once from the real site content.
 * Kept apart from the API route so tests can build prompts from sample
 * data instead.
 */
export const siteInstructions = buildSystemPrompt({
  assistantName: chatAssistantName,
  profile,
  projects,
  journey,
  skills,
  contactMessage,
  navLinks,
  additionalInfo,
});
