import type { NavLink } from "@/content/navigation";

type NavProps = {
  /** Shown on the left; clicking it scrolls back to the top. */
  name: string;
  links: NavLink[];
};

/**
 * Top navigation bar. Sticks to the top while scrolling, with a slightly
 * see-through blurred background so content stays readable underneath.
 * On narrow screens the links simply wrap - no hamburger menu needed
 * for four links.
 */
export function Nav({ name, links }: NavProps) {
  return (
    // id="top" is the target of the name link ("#top").
    <header
      id="top"
      className="sticky top-0 z-10 border-b border-zinc-200 bg-background/80 backdrop-blur dark:border-zinc-800"
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3"
      >
        <a
          href="#top"
          className="font-semibold hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {name}
        </a>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-zinc-600 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-zinc-400"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
