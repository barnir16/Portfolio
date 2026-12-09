import { Section } from "@/components/Section";
import { Tag } from "@/components/Tag";
import type { SkillGroup } from "@/content/skills";

type SkillsProps = {
  groups: SkillGroup[];
};

/**
 * Skills section: each group is a small heading with its skills as tags,
 * laid out in two columns on wider screens.
 * Renders nothing when there are no groups.
 */
export function Skills({ groups }: SkillsProps) {
  if (groups.length === 0) {
    return null;
  }

  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
              {group.label}
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
