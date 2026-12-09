import { secondaryButton } from "@/components/buttonStyles";
import { Section } from "@/components/Section";
import type { ProfileLink } from "@/content/profile";

type ContactProps = {
  message: string;
  email: string;
  links: ProfileLink[];
};

/**
 * Contact section: a short message plus email and profile links.
 * Contact details come in as props (from profile.ts), so they are
 * defined once and shared with the About section.
 */
export function Contact({ message, email, links }: ContactProps) {
  return (
    <Section id="contact" title="Contact">
      <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
        {message}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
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
    </Section>
  );
}
