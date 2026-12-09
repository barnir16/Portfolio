import { primaryButton, secondaryButton } from "@/components/buttonStyles";
import type { Profile } from "@/content/profile";

type AboutProps = {
  profile: Profile;
};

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
