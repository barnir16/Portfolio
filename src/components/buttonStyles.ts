/**
 * Shared Tailwind classes for pill-shaped link buttons.
 * Used by About and Contact, so both sections look the same and a style
 * change happens in one place.
 */

/** Base look shared by every link button. */
const linkButton =
  "inline-flex items-center rounded-full border px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Filled style for the main action.
 * Dark mode uses dark text, since the lighter dark-mode accent is too
 * bright for white text to stay readable.
 */
export const primaryButton = `${linkButton} border-accent bg-accent text-white hover:opacity-90 dark:text-zinc-950`;

/** Outlined style for secondary actions. */
export const secondaryButton = `${linkButton} border-zinc-300 text-zinc-800 hover:border-accent hover:text-accent dark:border-zinc-700 dark:text-zinc-200`;
