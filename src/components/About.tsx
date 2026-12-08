import type { Profile } from "@/content/profile";

type AboutProps = {
  profile: Profile;
};

/** Shared look for the action links (CV, email, GitHub, LinkedIn). */
const linkButton =
  "inline-flex items-center rounded-full border px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * Filled style for the main action.
 * Dark mode uses dark text, since the lighter dark-mode accent is too
 * bright for white text to stay readable.
 */
const primaryButton = `${linkButton} border-accent bg-accent text-white hover:opacity-90 dark:text-zinc-950`;

/** Outlined style for secondary actions. */
const secondaryButton = `${linkButton} border-zinc-300 text-zinc-800 hover:border-accent hover:text-accent dark:border-zinc-700 dark:text-zinc-200`;

/**
 * About section - the first thing visitors see.
 *
 * It holds no personal text itself: everything comes from the `profile`
 * prop (real data lives in src/content/profile.ts). That keeps the
 * component reusable and easy to test with sample data.
 */
export function About({ profile }: AboutProps) {
  const { name, title, bio, funFact, email, links, cvUrl } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-28"
    >
      <h1
        id="about-heading"
        className="text-4xl font-bold tracking-tight sm:text-5xl"
      >
        {name}
      </h1>
      <p className="mt-3 text-lg font-medium text-accent">{title}</p>

      <div className="mt-8 space-y-4 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
        {bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {/* Optional - only rendered when the profile has one. */}
      {funFact && (
        <p className="mt-6 text-base text-zinc-500 italic dark:text-zinc-400">
          {funFact}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-3">
        {/* Hidden until a public CV exists (see cvUrl in profile.ts). */}
        {cvUrl && (
          <a href={cvUrl} download className={primaryButton}>
            Download CV
          </a>
        )}
        <a href={`mailto:${email}`} className={secondaryButton}>
          {email}
        </a>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            // External sites open in a new tab. "noopener noreferrer" stops
            // the new tab from getting access back to this page.
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryButton}
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
