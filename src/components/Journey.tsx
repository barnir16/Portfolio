import { Section } from "@/components/Section";
import type { JourneyEntry } from "@/content/journey";

type JourneyItemProps = {
  entry: JourneyEntry;
};

/**
 * One timeline entry: period, title, organization and optional highlights.
 * The highlights list is left out entirely when there are none.
 */
export function JourneyItem({ entry }: JourneyItemProps) {
  const { title, organization, period, highlights } = entry;

  return (
    <div>
      <p className="text-sm font-medium text-accent">{period}</p>
      <h3 className="mt-1 text-lg font-semibold">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400">{organization}</p>
      {highlights && highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

type JourneyProps = {
  entries: JourneyEntry[];
};

/**
 * Journey section: a vertical timeline, newest first.
 *
 * An ordered list (<ol>) because the order carries meaning - screen readers
 * announce it as a numbered sequence. The left border draws the timeline
 * line, and each entry gets a small dot on it (decorative, so hidden from
 * screen readers). Renders nothing when there are no entries.
 */
export function Journey({ entries }: JourneyProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <Section
      id="journey"
      title="Journey"
      description="Where I've been, newest first."
    >
      <ol className="space-y-10 border-l border-zinc-200 pl-8 dark:border-zinc-800">
        {entries.map((entry) => (
          <li key={`${entry.title}-${entry.period}`} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full border-2 border-accent bg-background"
            />
            <JourneyItem entry={entry} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
