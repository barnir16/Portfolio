/**
 * Links shown in the top navigation bar.
 * Each href must match a section id on the page ("#projects" -> id="projects");
 * a page test checks this, so a renamed section can't leave a broken link.
 */

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
