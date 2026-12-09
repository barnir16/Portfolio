/**
 * Content for the chat assistant: its name, intro text, starter questions
 * and any extra topics it may answer about beyond the rest of the site.
 */

/** An extra topic the assistant may answer about, beyond the site content. */
export type AdditionalInfo = {
  /** Short name, e.g. "Availability". */
  topic: string;
  /** The facts the assistant may use for this topic. */
  content: string;
};

/** Shown in the chat header and used by the assistant to introduce itself. */
export const chatAssistantName = "Bar's portfolio assistant";

/** Clickable suggestions shown while the chat is empty. */
export const starterQuestions: string[] = [
  "What has Bar built?",
  "What's Bar's background?",
  "How can I contact Bar?",
];

/** Small print under the chat. */
export const chatDisclaimer =
  "AI assistant - answers may be imperfect. For anything important, contact Bar.";

/**
 * Extra topics beyond the site content. Empty for now - add an entry
 * here and the assistant can answer about it, with no code changes.
 */
export const additionalInfo: AdditionalInfo[] = [];
