import type { ReactNode } from "react";

type SectionProps = {
  /** HTML id - lets in-page links like "#projects" scroll to this section. */
  id: string;
  /** Section title, shown as a level-2 heading. */
  title: string;
  /** Optional short line under the title. */
  description?: string;
  children: ReactNode;
};

/**
 * Shared wrapper for every page section (Projects, Journey, Skills...).
 *
 * Keeps width, spacing and heading style identical across sections, and
 * links the <section> to its heading (aria-labelledby) so screen readers
 * list it as a named region, e.g. "Projects region".
 */
export function Section({ id, title, description, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      // scroll-mt leaves room above the heading when jumping via a nav link,
      // so a sticky nav bar (added later) won't cover it.
      className="mx-auto w-full max-w-3xl scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <h2
        id={headingId}
        className="text-2xl font-bold tracking-tight sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">{description}</p>
      )}
      <div className="mt-8">{children}</div>
    </section>
  );
}
